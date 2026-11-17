"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.answersReviewedBy = exports.answersByTopic = exports.getAnswer = exports.ANSWERS_REVIEWED = exports.ANSWERS_PUBLISHED = exports.ANSWERS = void 0;
exports.answersFor = answersFor;
exports.answerPlainText = answerPlainText;
const a1_choosing_1 = require("./a1-choosing");
const a2_missing_1 = require("./a2-missing");
const a3_saving_1 = require("./a3-saving");
const a4_pain_1 = require("./a4-pain");
const a5_gums_1 = require("./a5-gums");
const a6_smile_1 = require("./a6-smile");
const a7_children_1 = require("./a7-children");
const types_1 = require("./types");
__exportStar(require("./types"), exports);
exports.ANSWERS = [...a1_choosing_1.A1, ...a2_missing_1.A2, ...a3_saving_1.A3, ...a4_pain_1.A4, ...a5_gums_1.A5, ...a6_smile_1.A6, ...a7_children_1.A7];
/** Date the doctors approved the text. Set on approval; drives datePublished. */
exports.ANSWERS_PUBLISHED = "2026-11-17";
/** Date of the last medical review. */
exports.ANSWERS_REVIEWED = "2026-11-17";
const getAnswer = (slug) => exports.ANSWERS.find((a) => a.slug === slug);
exports.getAnswer = getAnswer;
const answersByTopic = () => types_1.ANSWER_TOPICS.map((t) => ({ ...t, items: exports.ANSWERS.filter((a) => a.topic === t.slug) }));
exports.answersByTopic = answersByTopic;
/** Treatment pages with no answer of their own borrow a close one. */
const ALIAS = { "/cosmetic-dentistry": "/smile-makeover", "/laser-dentistry": "/gum-disease", "/full-mouth-rehabilitation": "/full-mouth-rehabilitation" };
/** Answers that support a given site path (treatment page, guide or profile), max 4:
 *  answers whose primary page it is, then their related answers. */
function answersFor(path, max = 4) {
    const p = ALIAS[path] ?? path;
    const direct = exports.ANSWERS.filter((a) => a.primary.href === p);
    const out = [...direct];
    for (const a of direct)
        for (const r of a.related) {
            const x = (0, exports.getAnswer)(r);
            if (x && !out.includes(x))
                out.push(x);
        }
    return out.slice(0, max);
}
/** Answers reviewed by a doctor, for the profile pages. */
const answersReviewedBy = (k) => exports.ANSWERS.filter((a) => a.reviewer === k);
exports.answersReviewedBy = answersReviewedBy;
/** Plain-text version of an answer for llms-full.txt. */
const strip = (t) => t.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
function answerPlainText(a) {
    const out = [`Short answer: ${a.quick}`];
    if (a.urgent)
        out.push(`When to get urgent help: ${a.urgent}`);
    for (const b of a.body) {
        if (b.type === "h2")
            out.push(`\n### ${b.text}`);
        else if (b.type === "ul" || b.type === "ol")
            out.push(b.items.map((i) => `- ${strip(i)}`).join("\n"));
        else if (b.type === "table")
            out.push([b.cols.join(" | "), ...b.rows.map((r) => r.map(strip).join(" | "))].join("\n"));
        else if ("text" in b)
            out.push(strip(b.text));
    }
    out.push("\n### Common questions");
    for (const f of a.faq)
        out.push(`- Q: ${f.q}\n  A: ${f.a}`);
    return out.join("\n");
}
