"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNotes = getNotes;
exports.saveNotes = saveNotes;
exports.createNote = createNote;
exports.deleteNote = deleteNote;
var anna_runtime_1 = require("../runtime/anna-runtime");
var STORAGE_KEY = "mini_notes_list";
// 获取全部笔记
function getNotes() {
    return __awaiter(this, void 0, void 0, function () {
        var rt, raw;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, anna_runtime_1.initRuntime)()];
                case 1:
                    rt = _a.sent();
                    return [4 /*yield*/, rt.storage.get(STORAGE_KEY)];
                case 2:
                    raw = _a.sent();
                    if (!raw)
                        return [2 /*return*/, []];
                    return [2 /*return*/, JSON.parse(raw)];
            }
        });
    });
}
// 保存笔记列表
function saveNotes(list) {
    return __awaiter(this, void 0, void 0, function () {
        var rt;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, (0, anna_runtime_1.initRuntime)()];
                case 1:
                    rt = _a.sent();
                    return [4 /*yield*/, rt.storage.set(STORAGE_KEY, JSON.stringify(list))];
                case 2:
                    _a.sent();
                    return [2 /*return*/];
            }
        });
    });
}
// 新建笔记
function createNote(content) {
    return __awaiter(this, void 0, void 0, function () {
        var list, newId;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    if (!content.trim())
                        throw new Error("空内容禁止保存");
                    return [4 /*yield*/, getNotes()];
                case 1:
                    list = _a.sent();
                    newId = list.length === 0 ? 1 : Math.max.apply(Math, list.map(function (n) { return n.id; })) + 1;
                    list.push({ id: newId, content: content });
                    return [4 /*yield*/, saveNotes(list)];
                case 2:
                    _a.sent();
                    return [2 /*return*/, list];
            }
        });
    });
}
// 删除笔记
function deleteNote(targetId) {
    return __awaiter(this, void 0, void 0, function () {
        var list, filtered;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0: return [4 /*yield*/, getNotes()];
                case 1:
                    list = _a.sent();
                    filtered = list.filter(function (item) { return item.id !== targetId; });
                    return [4 /*yield*/, saveNotes(filtered)];
                case 2:
                    _a.sent();
                    return [2 /*return*/, filtered];
            }
        });
    });
}
