package rpc

import (
	"bufio"
	"encoding/json"
	"fmt"
	"os"
)

// JSON-RPC 标准结构
const RPCVersion = "2.0"

type Request struct {
	JSONRPC string          `json:"jsonrpc"`
	ID      any             `json:"id,omitempty"`
	Method  string          `json:"method"`
	Params  json.RawMessage `json:"params,omitempty"`
}

type Response struct {
	JSONRPC string          `json:"jsonrpc"`
	ID      any             `json:"id,omitempty"`
	Result  any             `json:"result,omitempty"`
	Error   *RPCError       `json:"error,omitempty"`
}

type RPCError struct {
	Code    int    `json:"code"`
	Message string `json:"message"`
}

// 输出标准响应到 stdout，日志输出 stderr
func SendResp(resp Response) error {
	data, err := json.Marshal(resp)
	if err != nil {
		return err
	}
	_, err = fmt.Fprintln(os.Stdout, string(data))
	os.Stdout.Sync()
	return err
}

func LogErr(msg any) {
	fmt.Fprintf(os.Stderr, "[tool-log] %v\n", msg)
}

// 持续读取 stdin 行
func ReadRequests() chan Request {
	ch := make(chan Request)
	go func() {
		scanner := bufio.NewScanner(os.Stdin)
		for scanner.Scan() {
			line := scanner.Text()
			var req Request
			if err := json.Unmarshal([]byte(line), &req); err != nil {
				LogErr("parse request failed: " + err.Error())
				continue
			}
			ch <- req
		}
		close(ch)
	}()
	return ch
}