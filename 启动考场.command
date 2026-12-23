#!/bin/zsh
cd "${0:A:h}" || exit 1
if ! command -v npm >/dev/null; then
  paths=("$HOME"/.local/node-*/bin(Nn))
  export PATH="${paths[-1]:-/opt/homebrew/bin}:/opt/homebrew/bin:$PATH"
fi
if [[ -z "$JAVA_HOME" ]]; then
  export JAVA_HOME="$(/usr/libexec/java_home 2>/dev/null)"
fi
[[ -n "$JAVA_HOME" ]] && export PATH="$JAVA_HOME/bin:$PATH"
npm run dev
