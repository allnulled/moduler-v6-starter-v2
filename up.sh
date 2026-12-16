#!/usr/bin/bash

# Preguntamos por el commit:
cat DEV.COMMIT.md

echo ''
echo ''

read -p "Is that commit message okay? [y/N] " r

if [[ "$r" =~ ^[Yy]$ ]]; then
    git add .
    git commit -F DEV.COMMIT.md
    git push
    cp DEV.COMMIT.md DEV.COMMIT-PREVIOUS.md
    : > DEV.COMMIT.md
fi

