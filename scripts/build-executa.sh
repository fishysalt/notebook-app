#!/bin/bash
set -e

TOOL_NAME="mini-notes-summarizer"
VERSION="0.1.0"
OUT_DIR="./dist-executa"
mkdir -p $OUT_DIR

# 构建 Darwin ARM64
GOARCH=arm64 GOOS=darwin go build -o ./$OUT_DIR/$TOOL_NAME ./executa/main.go
tar -czf $OUT_DIR/${TOOL_NAME}-${VERSION}-darwin-arm64.tar.gz -C $OUT_DIR $TOOL_NAME

# 构建 Darwin x86_64
GOARCH=amd64 GOOS=darwin go build -o ./$OUT_DIR/$TOOL_NAME ./executa/main.go
tar -czf $OUT_DIR/${TOOL_NAME}-${VERSION}-darwin-x86_64.tar.gz -C $OUT_DIR $TOOL_NAME

# 构建 Windows x86_64
GOARCH=amd64 GOOS=windows go build -o ./$OUT_DIR/${TOOL_NAME}.exe ./executa/main.go
zip -q $OUT_DIR/${TOOL_NAME}-${VERSION}-windows-x86_64.zip $OUT_DIR/${TOOL_NAME}.exe

echo "打包完成，产物输出至 $OUT_DIR"