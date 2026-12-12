#!/usr/bin/env bash
# Server hardening for the logicaltriangle.co box (Ubuntu + aaPanel + nginx). Run on the server as root:
#
#   bash harden-server.sh                         # report only: shows what is weak, changes nothing
#   bash harden-server.sh --apply ADMIN_IP        # fix it; the aaPanel admin port opens only to ADMIN_IP
#   bash harden-server.sh --apply tunnel          # fix it; close the aaPanel port to everyone (reach it over SSH:
#                                                 #   ssh -L 7800:127.0.0.1:PANELPORT root@SERVER, then open localhost:7800)
#
# Safety: every step checks before it changes anything, and refuses steps that could lock you out:
#  - SSH password login is only switched off when an SSH key is already installed, and the new SSH settings are
#    tested (sshd -t) before reload; a failing test restores the old settings.
#  - The firewall always keeps port 22 open before it is switched on.
# Run it from a second SSH session the first time, so you keep one session open while checking the result.
set -euo pipefail

MODE="${1:-check}"
ADMIN_IP="${2:-}"
[ "$MODE" = "--apply" ] && APPLY=1 || APPLY=0
if [ "$APPLY" = 1 ] && [ -z "$ADMIN_IP" ]; then
  echo "Usage: bash harden-server.sh --apply ADMIN_IP|tunnel  (your office IP, or 'tunnel' to close the panel port)"
  exit 1
fi
if [ "$APPLY" = 1 ] && [ "$ADMIN_IP" != tunnel ] && ! [[ "$ADMIN_IP" =~ ^[0-9]{1,3}(\.[0-9]{1,3}){3}(/[0-9]{1,2})?$ ]]; then
  echo "ADMIN_IP must be an IPv4 address like 203.0.113.7 (or 203.0.113.0/24), or 'tunnel'."
  exit 1
fi
[ "$(id -u)" = 0 ] || { echo "Run as root."; exit 1; }

ok() { printf '  \033[32mOK\033[0m   %s\n' "$1"; }
warn() { printf '  \033[33mFIX\033[0m  %s\n' "$1"; }
did() { printf '  \033[36mDONE\033[0m %s\n' "$1"; }
section() { printf '\n%s\n' "$1"; }

PANEL_PORT="$(cat /www/server/panel/data/port.pl 2>/dev/null || true)"

# ── 1. Automatic security updates ─────────────────────────────────────────────
section "1. Security updates"
if dpkg -s unattended-upgrades >/dev/null 2>&1 && grep -qs 'Unattended-Upgrade "1"' /etc/apt/apt.conf.d/20auto-upgrades; then
  ok "unattended-upgrades installs security updates automatically"
elif [ "$APPLY" = 1 ]; then
  apt-get update -qq && DEBIAN_FRONTEND=noninteractive apt-get install -y -qq unattended-upgrades >/dev/null
  printf 'APT::Periodic::Update-Package-Lists "1";\nAPT::Periodic::Unattended-Upgrade "1";\n' >/etc/apt/apt.conf.d/20auto-upgrades
  did "unattended-upgrades installed and switched on"
else
  warn "security updates are not automatic (unattended-upgrades)"
fi

# ── 2. SSH: keys only ─────────────────────────────────────────────────────────
section "2. SSH"
HAS_KEY=0
for f in /root/.ssh/authorized_keys /home/*/.ssh/authorized_keys; do
  [ -s "$f" ] && grep -qE '^(ssh-(ed25519|rsa)|ecdsa-sha2-|sk-)' "$f" && HAS_KEY=1
done
PW_AUTH="$(sshd -T 2>/dev/null | awk '/^passwordauthentication /{print $2}' || true)"
ROOT_LOGIN="$(sshd -T 2>/dev/null | awk '/^permitrootlogin /{print $2}' || true)"
if [ "$PW_AUTH" = no ] && [ "$ROOT_LOGIN" != yes ]; then
  ok "password login is off; root can only log in with a key"
elif [ "$HAS_KEY" = 0 ]; then
  warn "password login is on, and no SSH key is installed. Add your key first (ssh-copy-id root@SERVER), then re-run"
elif [ "$APPLY" = 1 ]; then
  DROPIN=/etc/ssh/sshd_config.d/99-logicaltriangle.conf
  mkdir -p /etc/ssh/sshd_config.d
  grep -qs '^Include /etc/ssh/sshd_config.d/\*.conf' /etc/ssh/sshd_config || sed -i '1i Include /etc/ssh/sshd_config.d/*.conf' /etc/ssh/sshd_config
  cat >"$DROPIN" <<'EOF'
# Written by deploy/harden-server.sh
PasswordAuthentication no
KbdInteractiveAuthentication no
PermitRootLogin prohibit-password
PermitEmptyPasswords no
MaxAuthTries 3
LoginGraceTime 30
X11Forwarding no
EOF
  if sshd -t; then
    systemctl reload ssh 2>/dev/null || systemctl reload sshd
    did "SSH now accepts keys only (settings in $DROPIN)"
  else
    rm -f "$DROPIN"
    warn "the new SSH settings failed sshd -t, so they were removed; SSH is unchanged"
  fi
else
  warn "SSH accepts passwords (passwordauthentication=$PW_AUTH, permitrootlogin=$ROOT_LOGIN); an SSH key is installed, so --apply can switch passwords off"
fi

# ── 3. Firewall: only SSH, HTTP, HTTPS (and the panel for one IP) ─────────────
section "3. Firewall"
if ! command -v ufw >/dev/null && [ "$APPLY" = 1 ]; then DEBIAN_FRONTEND=noninteractive apt-get install -y -qq ufw >/dev/null; fi
if command -v ufw >/dev/null; then
  STATUS="$(ufw status verbose 2>/dev/null || true)"
  if [ "$APPLY" = 1 ]; then
    ufw allow 22/tcp >/dev/null    # first, so this SSH session survives
    ufw allow 80/tcp >/dev/null
    ufw allow 443/tcp >/dev/null
    if [ -n "$PANEL_PORT" ]; then
      OPEN="^\[ *[0-9]+\] ${PANEL_PORT}(/tcp)?( \(v6\))? +ALLOW IN +Anywhere"   # "open to all" rules, IPv4 and IPv6
      while ufw status numbered | grep -qE "$OPEN"; do
        n="$(ufw status numbered | grep -E "$OPEN" | head -1 | sed -E 's/^\[ *([0-9]+)\].*/\1/')"
        yes | ufw delete "$n" >/dev/null
      done
      if [ "$ADMIN_IP" != tunnel ]; then
        ufw allow from "$ADMIN_IP" to any port "$PANEL_PORT" proto tcp >/dev/null
        did "aaPanel port $PANEL_PORT open only to $ADMIN_IP"
      else
        did "aaPanel port $PANEL_PORT closed (use an SSH tunnel)"
      fi
    fi
    ufw default deny incoming >/dev/null
    ufw default allow outgoing >/dev/null
    yes | ufw enable >/dev/null
    did "firewall on: incoming allowed only on 22, 80, 443"
  elif echo "$STATUS" | grep -q "Status: active" && echo "$STATUS" | grep -q "deny (incoming)"; then
    ok "firewall is on and denies incoming by default"
    [ -n "$PANEL_PORT" ] && echo "$STATUS" | grep -qE "^${PANEL_PORT}(/tcp)?( \(v6\))? +ALLOW IN +Anywhere" &&
      warn "aaPanel port $PANEL_PORT is open to the whole internet"
  else
    warn "firewall (ufw) is off or allows incoming by default"
  fi
else
  warn "ufw is not installed"
fi

# ── 4. fail2ban ───────────────────────────────────────────────────────────────
section "4. fail2ban"
if systemctl is-active --quiet fail2ban; then
  ok "fail2ban is running: $(fail2ban-client status 2>/dev/null | awk -F: '/Jail list/{print $2}' | xargs)"
  fail2ban-client status 2>/dev/null | grep -q sshd || warn "no sshd jail; add one in /etc/fail2ban/jail.d/"
elif [ "$APPLY" = 1 ]; then
  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq fail2ban >/dev/null
  printf '[sshd]\nenabled = true\nmaxretry = 5\nbantime = 3600\n' >/etc/fail2ban/jail.d/sshd.local
  systemctl enable --now fail2ban >/dev/null
  did "fail2ban installed and running with an sshd jail (copy deploy/fail2ban/* for the nginx jails)"
else
  warn "fail2ban is not running"
fi

# ── 5. aaPanel ────────────────────────────────────────────────────────────────
section "5. aaPanel admin panel"
if [ -d /www/server/panel ]; then
  [ -s /www/server/panel/data/admin_path.pl ] && ok "panel has a secret entrance path" ||
    warn "panel has no secret entrance path (aaPanel > Settings > Security entrance)"
  [ -f /www/server/panel/data/two_step_auth.txt ] || [ -f /www/server/panel/data/authenticator.json ] &&
    ok "two-factor login looks enabled" ||
    warn "turn on two-factor login: aaPanel > Settings > Google authenticator"
  [ -f /www/server/panel/data/ssl.pl ] && ok "panel uses HTTPS" || warn "turn on panel SSL: aaPanel > Settings > Panel SSL"
  echo "  Also: use a long unique panel password, and keep aaPanel updated (bt -> option 16 or the panel's Update button)."
else
  ok "no aaPanel found"
fi

# ── 6. nginx ──────────────────────────────────────────────────────────────────
section "6. nginx"
if command -v nginx >/dev/null; then
  nginx -V 2>&1 | grep -q 'http_js\|njs' || [ -f /usr/lib/nginx/modules/ngx_http_js_module.so ] &&
    ok "njs module available (needed by the contact form)" ||
    warn "njs module missing: apt install libnginx-mod-http-js (or an aaPanel nginx build with njs)"
  nginx -t >/dev/null 2>&1 && ok "nginx configuration is valid" || warn "nginx -t fails; run it to see why"
  [ -f /etc/nginx/lt-form-keys.conf ] && {
    perm="$(stat -c %a /etc/nginx/lt-form-keys.conf)"
    [ "$perm" = 640 ] || [ "$perm" = 600 ] && ok "form keys file is private ($perm)" || {
      if [ "$APPLY" = 1 ]; then chmod 640 /etc/nginx/lt-form-keys.conf; chown root:root /etc/nginx/lt-form-keys.conf; did "form keys file set to 640"
      else warn "form keys file is readable by everyone ($perm); should be 640"; fi
    }
  }
fi

echo
[ "$APPLY" = 1 ] && echo "Done. Check from a NEW terminal that SSH still works before closing this one." ||
  echo "Report only. Re-run with --apply ADMIN_IP (or --apply tunnel) to fix the FIX lines it can."
