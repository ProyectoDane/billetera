#!/usr/bin/env bash
export JAVA_HOME=/opt/homebrew/opt/openjdk@21/libexec/openjdk.jdk/Contents/Home
export PATH=$JAVA_HOME/bin:$PATH
#nvm use stable
eas build --profile preview --platform android --local
