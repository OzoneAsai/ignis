/* Ignis Connector v0.1.5-beta.9 */
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all2) => {
  for (var name in all2)
    __defProp(target, name, { get: all2[name], enumerable: true });
};
var __copyProps = (to, from2, except, desc) => {
  if (from2 && typeof from2 === "object" || typeof from2 === "function") {
    for (let key of __getOwnPropNames(from2))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from2[key], enumerable: !(desc = __getOwnPropDesc(from2, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/fast-diff/diff.js
var require_diff = __commonJS({
  "../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/fast-diff/diff.js"(exports, module2) {
    var DIFF_DELETE = -1;
    var DIFF_INSERT = 1;
    var DIFF_EQUAL = 0;
    function diff_main(text1, text2, cursor_pos, cleanup, _fix_unicode) {
      if (text1 === text2) {
        if (text1) {
          return [[DIFF_EQUAL, text1]];
        }
        return [];
      }
      if (cursor_pos != null) {
        var editdiff = find_cursor_edit_diff(text1, text2, cursor_pos);
        if (editdiff) {
          return editdiff;
        }
      }
      var commonlength = diff_commonPrefix(text1, text2);
      var commonprefix = text1.substring(0, commonlength);
      text1 = text1.substring(commonlength);
      text2 = text2.substring(commonlength);
      commonlength = diff_commonSuffix(text1, text2);
      var commonsuffix = text1.substring(text1.length - commonlength);
      text1 = text1.substring(0, text1.length - commonlength);
      text2 = text2.substring(0, text2.length - commonlength);
      var diffs = diff_compute_(text1, text2);
      if (commonprefix) {
        diffs.unshift([DIFF_EQUAL, commonprefix]);
      }
      if (commonsuffix) {
        diffs.push([DIFF_EQUAL, commonsuffix]);
      }
      diff_cleanupMerge(diffs, _fix_unicode);
      if (cleanup) {
        diff_cleanupSemantic(diffs);
      }
      return diffs;
    }
    function diff_compute_(text1, text2) {
      var diffs;
      if (!text1) {
        return [[DIFF_INSERT, text2]];
      }
      if (!text2) {
        return [[DIFF_DELETE, text1]];
      }
      var longtext = text1.length > text2.length ? text1 : text2;
      var shorttext = text1.length > text2.length ? text2 : text1;
      var i = longtext.indexOf(shorttext);
      if (i !== -1) {
        diffs = [
          [DIFF_INSERT, longtext.substring(0, i)],
          [DIFF_EQUAL, shorttext],
          [DIFF_INSERT, longtext.substring(i + shorttext.length)]
        ];
        if (text1.length > text2.length) {
          diffs[0][0] = diffs[2][0] = DIFF_DELETE;
        }
        return diffs;
      }
      if (shorttext.length === 1) {
        return [
          [DIFF_DELETE, text1],
          [DIFF_INSERT, text2]
        ];
      }
      var hm = diff_halfMatch_(text1, text2);
      if (hm) {
        var text1_a = hm[0];
        var text1_b = hm[1];
        var text2_a = hm[2];
        var text2_b = hm[3];
        var mid_common = hm[4];
        var diffs_a = diff_main(text1_a, text2_a);
        var diffs_b = diff_main(text1_b, text2_b);
        return diffs_a.concat([[DIFF_EQUAL, mid_common]], diffs_b);
      }
      return diff_bisect_(text1, text2);
    }
    function diff_bisect_(text1, text2) {
      var text1_length = text1.length;
      var text2_length = text2.length;
      var max_d = Math.ceil((text1_length + text2_length) / 2);
      var v_offset = max_d;
      var v_length = 2 * max_d;
      var v1 = new Array(v_length);
      var v2 = new Array(v_length);
      for (var x = 0; x < v_length; x++) {
        v1[x] = -1;
        v2[x] = -1;
      }
      v1[v_offset + 1] = 0;
      v2[v_offset + 1] = 0;
      var delta = text1_length - text2_length;
      var front = delta % 2 !== 0;
      var k1start = 0;
      var k1end = 0;
      var k2start = 0;
      var k2end = 0;
      for (var d = 0; d < max_d; d++) {
        for (var k1 = -d + k1start; k1 <= d - k1end; k1 += 2) {
          var k1_offset = v_offset + k1;
          var x1;
          if (k1 === -d || k1 !== d && v1[k1_offset - 1] < v1[k1_offset + 1]) {
            x1 = v1[k1_offset + 1];
          } else {
            x1 = v1[k1_offset - 1] + 1;
          }
          var y1 = x1 - k1;
          while (x1 < text1_length && y1 < text2_length && text1.charAt(x1) === text2.charAt(y1)) {
            x1++;
            y1++;
          }
          v1[k1_offset] = x1;
          if (x1 > text1_length) {
            k1end += 2;
          } else if (y1 > text2_length) {
            k1start += 2;
          } else if (front) {
            var k2_offset = v_offset + delta - k1;
            if (k2_offset >= 0 && k2_offset < v_length && v2[k2_offset] !== -1) {
              var x2 = text1_length - v2[k2_offset];
              if (x1 >= x2) {
                return diff_bisectSplit_(text1, text2, x1, y1);
              }
            }
          }
        }
        for (var k2 = -d + k2start; k2 <= d - k2end; k2 += 2) {
          var k2_offset = v_offset + k2;
          var x2;
          if (k2 === -d || k2 !== d && v2[k2_offset - 1] < v2[k2_offset + 1]) {
            x2 = v2[k2_offset + 1];
          } else {
            x2 = v2[k2_offset - 1] + 1;
          }
          var y2 = x2 - k2;
          while (x2 < text1_length && y2 < text2_length && text1.charAt(text1_length - x2 - 1) === text2.charAt(text2_length - y2 - 1)) {
            x2++;
            y2++;
          }
          v2[k2_offset] = x2;
          if (x2 > text1_length) {
            k2end += 2;
          } else if (y2 > text2_length) {
            k2start += 2;
          } else if (!front) {
            var k1_offset = v_offset + delta - k2;
            if (k1_offset >= 0 && k1_offset < v_length && v1[k1_offset] !== -1) {
              var x1 = v1[k1_offset];
              var y1 = v_offset + x1 - k1_offset;
              x2 = text1_length - x2;
              if (x1 >= x2) {
                return diff_bisectSplit_(text1, text2, x1, y1);
              }
            }
          }
        }
      }
      return [
        [DIFF_DELETE, text1],
        [DIFF_INSERT, text2]
      ];
    }
    function diff_bisectSplit_(text1, text2, x, y) {
      var text1a = text1.substring(0, x);
      var text2a = text2.substring(0, y);
      var text1b = text1.substring(x);
      var text2b = text2.substring(y);
      var diffs = diff_main(text1a, text2a);
      var diffsb = diff_main(text1b, text2b);
      return diffs.concat(diffsb);
    }
    function diff_commonPrefix(text1, text2) {
      if (!text1 || !text2 || text1.charAt(0) !== text2.charAt(0)) {
        return 0;
      }
      var pointermin = 0;
      var pointermax = Math.min(text1.length, text2.length);
      var pointermid = pointermax;
      var pointerstart = 0;
      while (pointermin < pointermid) {
        if (text1.substring(pointerstart, pointermid) == text2.substring(pointerstart, pointermid)) {
          pointermin = pointermid;
          pointerstart = pointermin;
        } else {
          pointermax = pointermid;
        }
        pointermid = Math.floor((pointermax - pointermin) / 2 + pointermin);
      }
      if (is_surrogate_pair_start(text1.charCodeAt(pointermid - 1))) {
        pointermid--;
      }
      return pointermid;
    }
    function diff_commonOverlap_(text1, text2) {
      var text1_length = text1.length;
      var text2_length = text2.length;
      if (text1_length == 0 || text2_length == 0) {
        return 0;
      }
      if (text1_length > text2_length) {
        text1 = text1.substring(text1_length - text2_length);
      } else if (text1_length < text2_length) {
        text2 = text2.substring(0, text1_length);
      }
      var text_length = Math.min(text1_length, text2_length);
      if (text1 == text2) {
        return text_length;
      }
      var best = 0;
      var length2 = 1;
      while (true) {
        var pattern = text1.substring(text_length - length2);
        var found = text2.indexOf(pattern);
        if (found == -1) {
          return best;
        }
        length2 += found;
        if (found == 0 || text1.substring(text_length - length2) == text2.substring(0, length2)) {
          best = length2;
          length2++;
        }
      }
    }
    function diff_commonSuffix(text1, text2) {
      if (!text1 || !text2 || text1.slice(-1) !== text2.slice(-1)) {
        return 0;
      }
      var pointermin = 0;
      var pointermax = Math.min(text1.length, text2.length);
      var pointermid = pointermax;
      var pointerend = 0;
      while (pointermin < pointermid) {
        if (text1.substring(text1.length - pointermid, text1.length - pointerend) == text2.substring(text2.length - pointermid, text2.length - pointerend)) {
          pointermin = pointermid;
          pointerend = pointermin;
        } else {
          pointermax = pointermid;
        }
        pointermid = Math.floor((pointermax - pointermin) / 2 + pointermin);
      }
      if (is_surrogate_pair_end(text1.charCodeAt(text1.length - pointermid))) {
        pointermid--;
      }
      return pointermid;
    }
    function diff_halfMatch_(text1, text2) {
      var longtext = text1.length > text2.length ? text1 : text2;
      var shorttext = text1.length > text2.length ? text2 : text1;
      if (longtext.length < 4 || shorttext.length * 2 < longtext.length) {
        return null;
      }
      function diff_halfMatchI_(longtext2, shorttext2, i) {
        var seed = longtext2.substring(i, i + Math.floor(longtext2.length / 4));
        var j = -1;
        var best_common = "";
        var best_longtext_a, best_longtext_b, best_shorttext_a, best_shorttext_b;
        while ((j = shorttext2.indexOf(seed, j + 1)) !== -1) {
          var prefixLength = diff_commonPrefix(
            longtext2.substring(i),
            shorttext2.substring(j)
          );
          var suffixLength = diff_commonSuffix(
            longtext2.substring(0, i),
            shorttext2.substring(0, j)
          );
          if (best_common.length < suffixLength + prefixLength) {
            best_common = shorttext2.substring(j - suffixLength, j) + shorttext2.substring(j, j + prefixLength);
            best_longtext_a = longtext2.substring(0, i - suffixLength);
            best_longtext_b = longtext2.substring(i + prefixLength);
            best_shorttext_a = shorttext2.substring(0, j - suffixLength);
            best_shorttext_b = shorttext2.substring(j + prefixLength);
          }
        }
        if (best_common.length * 2 >= longtext2.length) {
          return [
            best_longtext_a,
            best_longtext_b,
            best_shorttext_a,
            best_shorttext_b,
            best_common
          ];
        } else {
          return null;
        }
      }
      var hm1 = diff_halfMatchI_(
        longtext,
        shorttext,
        Math.ceil(longtext.length / 4)
      );
      var hm2 = diff_halfMatchI_(
        longtext,
        shorttext,
        Math.ceil(longtext.length / 2)
      );
      var hm;
      if (!hm1 && !hm2) {
        return null;
      } else if (!hm2) {
        hm = hm1;
      } else if (!hm1) {
        hm = hm2;
      } else {
        hm = hm1[4].length > hm2[4].length ? hm1 : hm2;
      }
      var text1_a, text1_b, text2_a, text2_b;
      if (text1.length > text2.length) {
        text1_a = hm[0];
        text1_b = hm[1];
        text2_a = hm[2];
        text2_b = hm[3];
      } else {
        text2_a = hm[0];
        text2_b = hm[1];
        text1_a = hm[2];
        text1_b = hm[3];
      }
      var mid_common = hm[4];
      return [text1_a, text1_b, text2_a, text2_b, mid_common];
    }
    function diff_cleanupSemantic(diffs) {
      var changes = false;
      var equalities = [];
      var equalitiesLength = 0;
      var lastequality = null;
      var pointer = 0;
      var length_insertions1 = 0;
      var length_deletions1 = 0;
      var length_insertions2 = 0;
      var length_deletions2 = 0;
      while (pointer < diffs.length) {
        if (diffs[pointer][0] == DIFF_EQUAL) {
          equalities[equalitiesLength++] = pointer;
          length_insertions1 = length_insertions2;
          length_deletions1 = length_deletions2;
          length_insertions2 = 0;
          length_deletions2 = 0;
          lastequality = diffs[pointer][1];
        } else {
          if (diffs[pointer][0] == DIFF_INSERT) {
            length_insertions2 += diffs[pointer][1].length;
          } else {
            length_deletions2 += diffs[pointer][1].length;
          }
          if (lastequality && lastequality.length <= Math.max(length_insertions1, length_deletions1) && lastequality.length <= Math.max(length_insertions2, length_deletions2)) {
            diffs.splice(equalities[equalitiesLength - 1], 0, [
              DIFF_DELETE,
              lastequality
            ]);
            diffs[equalities[equalitiesLength - 1] + 1][0] = DIFF_INSERT;
            equalitiesLength--;
            equalitiesLength--;
            pointer = equalitiesLength > 0 ? equalities[equalitiesLength - 1] : -1;
            length_insertions1 = 0;
            length_deletions1 = 0;
            length_insertions2 = 0;
            length_deletions2 = 0;
            lastequality = null;
            changes = true;
          }
        }
        pointer++;
      }
      if (changes) {
        diff_cleanupMerge(diffs);
      }
      diff_cleanupSemanticLossless(diffs);
      pointer = 1;
      while (pointer < diffs.length) {
        if (diffs[pointer - 1][0] == DIFF_DELETE && diffs[pointer][0] == DIFF_INSERT) {
          var deletion = diffs[pointer - 1][1];
          var insertion = diffs[pointer][1];
          var overlap_length1 = diff_commonOverlap_(deletion, insertion);
          var overlap_length2 = diff_commonOverlap_(insertion, deletion);
          if (overlap_length1 >= overlap_length2) {
            if (overlap_length1 >= deletion.length / 2 || overlap_length1 >= insertion.length / 2) {
              diffs.splice(pointer, 0, [
                DIFF_EQUAL,
                insertion.substring(0, overlap_length1)
              ]);
              diffs[pointer - 1][1] = deletion.substring(
                0,
                deletion.length - overlap_length1
              );
              diffs[pointer + 1][1] = insertion.substring(overlap_length1);
              pointer++;
            }
          } else {
            if (overlap_length2 >= deletion.length / 2 || overlap_length2 >= insertion.length / 2) {
              diffs.splice(pointer, 0, [
                DIFF_EQUAL,
                deletion.substring(0, overlap_length2)
              ]);
              diffs[pointer - 1][0] = DIFF_INSERT;
              diffs[pointer - 1][1] = insertion.substring(
                0,
                insertion.length - overlap_length2
              );
              diffs[pointer + 1][0] = DIFF_DELETE;
              diffs[pointer + 1][1] = deletion.substring(overlap_length2);
              pointer++;
            }
          }
          pointer++;
        }
        pointer++;
      }
    }
    var nonAlphaNumericRegex_ = /[^a-zA-Z0-9]/;
    var whitespaceRegex_ = /\s/;
    var linebreakRegex_ = /[\r\n]/;
    var blanklineEndRegex_ = /\n\r?\n$/;
    var blanklineStartRegex_ = /^\r?\n\r?\n/;
    function diff_cleanupSemanticLossless(diffs) {
      function diff_cleanupSemanticScore_(one, two) {
        if (!one || !two) {
          return 6;
        }
        var char1 = one.charAt(one.length - 1);
        var char2 = two.charAt(0);
        var nonAlphaNumeric1 = char1.match(nonAlphaNumericRegex_);
        var nonAlphaNumeric2 = char2.match(nonAlphaNumericRegex_);
        var whitespace1 = nonAlphaNumeric1 && char1.match(whitespaceRegex_);
        var whitespace2 = nonAlphaNumeric2 && char2.match(whitespaceRegex_);
        var lineBreak1 = whitespace1 && char1.match(linebreakRegex_);
        var lineBreak2 = whitespace2 && char2.match(linebreakRegex_);
        var blankLine1 = lineBreak1 && one.match(blanklineEndRegex_);
        var blankLine2 = lineBreak2 && two.match(blanklineStartRegex_);
        if (blankLine1 || blankLine2) {
          return 5;
        } else if (lineBreak1 || lineBreak2) {
          return 4;
        } else if (nonAlphaNumeric1 && !whitespace1 && whitespace2) {
          return 3;
        } else if (whitespace1 || whitespace2) {
          return 2;
        } else if (nonAlphaNumeric1 || nonAlphaNumeric2) {
          return 1;
        }
        return 0;
      }
      var pointer = 1;
      while (pointer < diffs.length - 1) {
        if (diffs[pointer - 1][0] == DIFF_EQUAL && diffs[pointer + 1][0] == DIFF_EQUAL) {
          var equality1 = diffs[pointer - 1][1];
          var edit = diffs[pointer][1];
          var equality2 = diffs[pointer + 1][1];
          var commonOffset = diff_commonSuffix(equality1, edit);
          if (commonOffset) {
            var commonString = edit.substring(edit.length - commonOffset);
            equality1 = equality1.substring(0, equality1.length - commonOffset);
            edit = commonString + edit.substring(0, edit.length - commonOffset);
            equality2 = commonString + equality2;
          }
          var bestEquality1 = equality1;
          var bestEdit = edit;
          var bestEquality2 = equality2;
          var bestScore = diff_cleanupSemanticScore_(equality1, edit) + diff_cleanupSemanticScore_(edit, equality2);
          while (edit.charAt(0) === equality2.charAt(0)) {
            equality1 += edit.charAt(0);
            edit = edit.substring(1) + equality2.charAt(0);
            equality2 = equality2.substring(1);
            var score = diff_cleanupSemanticScore_(equality1, edit) + diff_cleanupSemanticScore_(edit, equality2);
            if (score >= bestScore) {
              bestScore = score;
              bestEquality1 = equality1;
              bestEdit = edit;
              bestEquality2 = equality2;
            }
          }
          if (diffs[pointer - 1][1] != bestEquality1) {
            if (bestEquality1) {
              diffs[pointer - 1][1] = bestEquality1;
            } else {
              diffs.splice(pointer - 1, 1);
              pointer--;
            }
            diffs[pointer][1] = bestEdit;
            if (bestEquality2) {
              diffs[pointer + 1][1] = bestEquality2;
            } else {
              diffs.splice(pointer + 1, 1);
              pointer--;
            }
          }
        }
        pointer++;
      }
    }
    function diff_cleanupMerge(diffs, fix_unicode) {
      diffs.push([DIFF_EQUAL, ""]);
      var pointer = 0;
      var count_delete = 0;
      var count_insert = 0;
      var text_delete = "";
      var text_insert = "";
      var commonlength;
      while (pointer < diffs.length) {
        if (pointer < diffs.length - 1 && !diffs[pointer][1]) {
          diffs.splice(pointer, 1);
          continue;
        }
        switch (diffs[pointer][0]) {
          case DIFF_INSERT:
            count_insert++;
            text_insert += diffs[pointer][1];
            pointer++;
            break;
          case DIFF_DELETE:
            count_delete++;
            text_delete += diffs[pointer][1];
            pointer++;
            break;
          case DIFF_EQUAL:
            var previous_equality = pointer - count_insert - count_delete - 1;
            if (fix_unicode) {
              if (previous_equality >= 0 && ends_with_pair_start(diffs[previous_equality][1])) {
                var stray = diffs[previous_equality][1].slice(-1);
                diffs[previous_equality][1] = diffs[previous_equality][1].slice(
                  0,
                  -1
                );
                text_delete = stray + text_delete;
                text_insert = stray + text_insert;
                if (!diffs[previous_equality][1]) {
                  diffs.splice(previous_equality, 1);
                  pointer--;
                  var k = previous_equality - 1;
                  if (diffs[k] && diffs[k][0] === DIFF_INSERT) {
                    count_insert++;
                    text_insert = diffs[k][1] + text_insert;
                    k--;
                  }
                  if (diffs[k] && diffs[k][0] === DIFF_DELETE) {
                    count_delete++;
                    text_delete = diffs[k][1] + text_delete;
                    k--;
                  }
                  previous_equality = k;
                }
              }
              if (starts_with_pair_end(diffs[pointer][1])) {
                var stray = diffs[pointer][1].charAt(0);
                diffs[pointer][1] = diffs[pointer][1].slice(1);
                text_delete += stray;
                text_insert += stray;
              }
            }
            if (pointer < diffs.length - 1 && !diffs[pointer][1]) {
              diffs.splice(pointer, 1);
              break;
            }
            if (text_delete.length > 0 || text_insert.length > 0) {
              if (text_delete.length > 0 && text_insert.length > 0) {
                commonlength = diff_commonPrefix(text_insert, text_delete);
                if (commonlength !== 0) {
                  if (previous_equality >= 0) {
                    diffs[previous_equality][1] += text_insert.substring(
                      0,
                      commonlength
                    );
                  } else {
                    diffs.splice(0, 0, [
                      DIFF_EQUAL,
                      text_insert.substring(0, commonlength)
                    ]);
                    pointer++;
                  }
                  text_insert = text_insert.substring(commonlength);
                  text_delete = text_delete.substring(commonlength);
                }
                commonlength = diff_commonSuffix(text_insert, text_delete);
                if (commonlength !== 0) {
                  diffs[pointer][1] = text_insert.substring(text_insert.length - commonlength) + diffs[pointer][1];
                  text_insert = text_insert.substring(
                    0,
                    text_insert.length - commonlength
                  );
                  text_delete = text_delete.substring(
                    0,
                    text_delete.length - commonlength
                  );
                }
              }
              var n = count_insert + count_delete;
              if (text_delete.length === 0 && text_insert.length === 0) {
                diffs.splice(pointer - n, n);
                pointer = pointer - n;
              } else if (text_delete.length === 0) {
                diffs.splice(pointer - n, n, [DIFF_INSERT, text_insert]);
                pointer = pointer - n + 1;
              } else if (text_insert.length === 0) {
                diffs.splice(pointer - n, n, [DIFF_DELETE, text_delete]);
                pointer = pointer - n + 1;
              } else {
                diffs.splice(
                  pointer - n,
                  n,
                  [DIFF_DELETE, text_delete],
                  [DIFF_INSERT, text_insert]
                );
                pointer = pointer - n + 2;
              }
            }
            if (pointer !== 0 && diffs[pointer - 1][0] === DIFF_EQUAL) {
              diffs[pointer - 1][1] += diffs[pointer][1];
              diffs.splice(pointer, 1);
            } else {
              pointer++;
            }
            count_insert = 0;
            count_delete = 0;
            text_delete = "";
            text_insert = "";
            break;
        }
      }
      if (diffs[diffs.length - 1][1] === "") {
        diffs.pop();
      }
      var changes = false;
      pointer = 1;
      while (pointer < diffs.length - 1) {
        if (diffs[pointer - 1][0] === DIFF_EQUAL && diffs[pointer + 1][0] === DIFF_EQUAL) {
          if (diffs[pointer][1].substring(
            diffs[pointer][1].length - diffs[pointer - 1][1].length
          ) === diffs[pointer - 1][1]) {
            diffs[pointer][1] = diffs[pointer - 1][1] + diffs[pointer][1].substring(
              0,
              diffs[pointer][1].length - diffs[pointer - 1][1].length
            );
            diffs[pointer + 1][1] = diffs[pointer - 1][1] + diffs[pointer + 1][1];
            diffs.splice(pointer - 1, 1);
            changes = true;
          } else if (diffs[pointer][1].substring(0, diffs[pointer + 1][1].length) == diffs[pointer + 1][1]) {
            diffs[pointer - 1][1] += diffs[pointer + 1][1];
            diffs[pointer][1] = diffs[pointer][1].substring(diffs[pointer + 1][1].length) + diffs[pointer + 1][1];
            diffs.splice(pointer + 1, 1);
            changes = true;
          }
        }
        pointer++;
      }
      if (changes) {
        diff_cleanupMerge(diffs, fix_unicode);
      }
    }
    function is_surrogate_pair_start(charCode) {
      return charCode >= 55296 && charCode <= 56319;
    }
    function is_surrogate_pair_end(charCode) {
      return charCode >= 56320 && charCode <= 57343;
    }
    function starts_with_pair_end(str) {
      return is_surrogate_pair_end(str.charCodeAt(0));
    }
    function ends_with_pair_start(str) {
      return is_surrogate_pair_start(str.charCodeAt(str.length - 1));
    }
    function remove_empty_tuples(tuples) {
      var ret = [];
      for (var i = 0; i < tuples.length; i++) {
        if (tuples[i][1].length > 0) {
          ret.push(tuples[i]);
        }
      }
      return ret;
    }
    function make_edit_splice(before, oldMiddle, newMiddle, after) {
      if (ends_with_pair_start(before) || starts_with_pair_end(after)) {
        return null;
      }
      return remove_empty_tuples([
        [DIFF_EQUAL, before],
        [DIFF_DELETE, oldMiddle],
        [DIFF_INSERT, newMiddle],
        [DIFF_EQUAL, after]
      ]);
    }
    function find_cursor_edit_diff(oldText, newText, cursor_pos) {
      var oldRange = typeof cursor_pos === "number" ? { index: cursor_pos, length: 0 } : cursor_pos.oldRange;
      var newRange = typeof cursor_pos === "number" ? null : cursor_pos.newRange;
      var oldLength = oldText.length;
      var newLength = newText.length;
      if (oldRange.length === 0 && (newRange === null || newRange.length === 0)) {
        var oldCursor = oldRange.index;
        var oldBefore = oldText.slice(0, oldCursor);
        var oldAfter = oldText.slice(oldCursor);
        var maybeNewCursor = newRange ? newRange.index : null;
        editBefore: {
          var newCursor = oldCursor + newLength - oldLength;
          if (maybeNewCursor !== null && maybeNewCursor !== newCursor) {
            break editBefore;
          }
          if (newCursor < 0 || newCursor > newLength) {
            break editBefore;
          }
          var newBefore = newText.slice(0, newCursor);
          var newAfter = newText.slice(newCursor);
          if (newAfter !== oldAfter) {
            break editBefore;
          }
          var prefixLength = Math.min(oldCursor, newCursor);
          var oldPrefix = oldBefore.slice(0, prefixLength);
          var newPrefix = newBefore.slice(0, prefixLength);
          if (oldPrefix !== newPrefix) {
            break editBefore;
          }
          var oldMiddle = oldBefore.slice(prefixLength);
          var newMiddle = newBefore.slice(prefixLength);
          return make_edit_splice(oldPrefix, oldMiddle, newMiddle, oldAfter);
        }
        editAfter: {
          if (maybeNewCursor !== null && maybeNewCursor !== oldCursor) {
            break editAfter;
          }
          var cursor = oldCursor;
          var newBefore = newText.slice(0, cursor);
          var newAfter = newText.slice(cursor);
          if (newBefore !== oldBefore) {
            break editAfter;
          }
          var suffixLength = Math.min(oldLength - cursor, newLength - cursor);
          var oldSuffix = oldAfter.slice(oldAfter.length - suffixLength);
          var newSuffix = newAfter.slice(newAfter.length - suffixLength);
          if (oldSuffix !== newSuffix) {
            break editAfter;
          }
          var oldMiddle = oldAfter.slice(0, oldAfter.length - suffixLength);
          var newMiddle = newAfter.slice(0, newAfter.length - suffixLength);
          return make_edit_splice(oldBefore, oldMiddle, newMiddle, oldSuffix);
        }
      }
      if (oldRange.length > 0 && newRange && newRange.length === 0) {
        replaceRange: {
          var oldPrefix = oldText.slice(0, oldRange.index);
          var oldSuffix = oldText.slice(oldRange.index + oldRange.length);
          var prefixLength = oldPrefix.length;
          var suffixLength = oldSuffix.length;
          if (newLength < prefixLength + suffixLength) {
            break replaceRange;
          }
          var newPrefix = newText.slice(0, prefixLength);
          var newSuffix = newText.slice(newLength - suffixLength);
          if (oldPrefix !== newPrefix || oldSuffix !== newSuffix) {
            break replaceRange;
          }
          var oldMiddle = oldText.slice(prefixLength, oldLength - suffixLength);
          var newMiddle = newText.slice(prefixLength, newLength - suffixLength);
          return make_edit_splice(oldPrefix, oldMiddle, newMiddle, oldSuffix);
        }
      }
      return null;
    }
    function diff3(text1, text2, cursor_pos, cleanup) {
      return diff_main(text1, text2, cursor_pos, cleanup, true);
    }
    diff3.INSERT = DIFF_INSERT;
    diff3.DELETE = DIFF_DELETE;
    diff3.EQUAL = DIFF_EQUAL;
    module2.exports = diff3;
  }
});

// ../../packages/sync-policy/src/index.js
var require_src = __commonJS({
  "../../packages/sync-policy/src/index.js"(exports, module2) {
    var RESERVED = /* @__PURE__ */ new Set([".obsidian", ".git", ".trash", ".ignis-connector"]);
    function canonicalPath(relative) {
      if (typeof relative !== "string" || !relative || relative.length > 2048 || relative.includes("\\") || relative.includes("\0") || relative.startsWith("/") || /[\r\n]/u.test(relative)) {
        throw new Error("Invalid relative Vault path");
      }
      const parts = relative.normalize("NFC").split("/");
      if (parts.some((part) => !part || part === "." || part === "..")) {
        throw new Error("Invalid Vault path segment");
      }
      return parts.join("/");
    }
    function excluded(relative) {
      return relative.split("/").some((part) => {
        const lower = part.toLocaleLowerCase("en-US");
        return RESERVED.has(lower) || lower.startsWith(".ignis-sync-tmp-") || lower.startsWith(".ignis-collab-tmp-");
      });
    }
    function comparisonKey(relative) {
      return canonicalPath(relative).toLocaleLowerCase("en-US");
    }
    function isInside(root, relative) {
      return relative === root || relative.startsWith(root + "/");
    }
    function createSyncPolicy({ enabled = false, roots = [] } = {}) {
      if (typeof enabled !== "boolean" || !Array.isArray(roots)) {
        throw new Error("Invalid synchronization policy");
      }
      const canonRoots = roots.map((raw) => {
        const normalized = canonicalPath(raw);
        if (excluded(normalized) || normalized.toLowerCase().endsWith(".md")) {
          throw new Error("Syncthing root must be an ordinary folder");
        }
        return comparisonKey(normalized);
      });
      for (let i = 0; i < canonRoots.length; i += 1) {
        for (let j = i + 1; j < canonRoots.length; j += 1) {
          if (isInside(canonRoots[i], canonRoots[j]) || isInside(canonRoots[j], canonRoots[i])) {
            throw new Error("Overlapping Syncthing roots");
          }
        }
      }
      const rootSet = Object.freeze(canonRoots);
      function ownerFor(relative) {
        let normalized;
        try {
          normalized = canonicalPath(relative);
        } catch {
          return "internal";
        }
        if (excluded(normalized))
          return "internal";
        if (!enabled)
          return "ignis";
        const lower = comparisonKey(normalized);
        const managed = rootSet.some((root) => isInside(root, lower));
        if (!managed)
          return "ignis";
        return lower.endsWith(".md") ? "conflict" : "syncthing";
      }
      return Object.freeze({ enabled, roots: rootSet, ownerFor });
    }
    module2.exports = { createSyncPolicy, canonicalPath };
  }
});

// ../../packages/sync-policy/src/media-bypass.js
var require_media_bypass = __commonJS({
  "../../packages/sync-policy/src/media-bypass.js"(exports, module2) {
    var MEDIA_BYPASS_TYPES2 = Object.freeze([
      "pdf",
      "docx",
      "xlsx",
      "pptx",
      "doc",
      "xls",
      "ppt",
      "odt",
      "ods",
      "odp",
      "epub",
      "png",
      "jpg",
      "jpeg",
      "gif",
      "webp",
      "heic",
      "mp3",
      "m4a",
      "wav",
      "mp4",
      "mov"
    ]);
    var KNOWN = new Set(MEDIA_BYPASS_TYPES2);
    function normalizeMediaBypassExtensions3(value = []) {
      if (!Array.isArray(value) || value.length > MEDIA_BYPASS_TYPES2.length) {
        throw new Error("Invalid media bypass extension list");
      }
      const extensions = value.map((raw) => {
        if (typeof raw !== "string" || !/^[a-zA-Z0-9]{2,6}$/.test(raw)) {
          throw new Error("Invalid media bypass extension");
        }
        const extension = raw.toLowerCase();
        if (!KNOWN.has(extension)) {
          throw new Error("Unsupported media bypass extension");
        }
        return extension;
      });
      return Object.freeze([...new Set(extensions)].sort());
    }
    function bypassesPath(relative, extensions) {
      if (typeof relative !== "string")
        return false;
      const name = relative.split("/").at(-1);
      const dot = name?.lastIndexOf(".") ?? -1;
      if (dot <= 0 || dot === name.length - 1)
        return false;
      return extensions.includes(name.slice(dot + 1).toLowerCase());
    }
    module2.exports = {
      MEDIA_BYPASS_TYPES: MEDIA_BYPASS_TYPES2,
      normalizeMediaBypassExtensions: normalizeMediaBypassExtensions3,
      bypassesPath
    };
  }
});

// ../../packages/sync-policy/src/content-scope.js
var require_content_scope = __commonJS({
  "../../packages/sync-policy/src/content-scope.js"(exports, module2) {
    var { createSyncPolicy } = require_src();
    var {
      normalizeMediaBypassExtensions: normalizeMediaBypassExtensions3,
      bypassesPath
    } = require_media_bypass();
    var CONTENT_SCOPES = Object.freeze(["all", "markdown-only"]);
    function createContentScope3(mode = "all", bypassExtensions = []) {
      if (!CONTENT_SCOPES.includes(mode)) {
        throw new Error("Unknown IGNIS sync content scope");
      }
      const base = createSyncPolicy();
      const bypass = normalizeMediaBypassExtensions3(bypassExtensions);
      function allowsPath(relative) {
        if (base.ownerFor(relative) !== "ignis")
          return false;
        return mode !== "markdown-only" || relative.toLowerCase().endsWith(".md") || bypassesPath(relative, bypass);
      }
      return Object.freeze({ mode, bypassExtensions: bypass, allowsPath });
    }
    module2.exports = { CONTENT_SCOPES, createContentScope: createContentScope3 };
  }
});

// src/main.ts
var main_exports = {};
__export(main_exports, {
  CollaboratorsModal: () => CollaboratorsModal,
  ConnectorSettings: () => ConnectorSettings,
  DisplayNameModal: () => DisplayNameModal,
  UndoReviewModal: () => UndoReviewModal,
  default: () => IgnisConnector
});
module.exports = __toCommonJS(main_exports);
var import_obsidian = require("obsidian");

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/map.js
var create = () => /* @__PURE__ */ new Map();
var copy = (m) => {
  const r = create();
  m.forEach((v, k) => {
    r.set(k, v);
  });
  return r;
};
var setIfUndefined = (map2, key, createT) => {
  let set = map2.get(key);
  if (set === void 0) {
    map2.set(key, set = createT());
  }
  return set;
};
var map = (m, f) => {
  const res = [];
  for (const [key, value] of m) {
    res.push(f(value, key));
  }
  return res;
};
var any = (m, f) => {
  for (const [key, value] of m) {
    if (f(value, key)) {
      return true;
    }
  }
  return false;
};

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/set.js
var create2 = () => /* @__PURE__ */ new Set();

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/array.js
var last = (arr) => arr[arr.length - 1];
var appendTo = (dest, src) => {
  for (let i = 0; i < src.length; i++) {
    dest.push(src[i]);
  }
};
var from = Array.from;
var every = (arr, f) => {
  for (let i = 0; i < arr.length; i++) {
    if (!f(arr[i], i, arr)) {
      return false;
    }
  }
  return true;
};
var some = (arr, f) => {
  for (let i = 0; i < arr.length; i++) {
    if (f(arr[i], i, arr)) {
      return true;
    }
  }
  return false;
};
var unfold = (len, f) => {
  const array = new Array(len);
  for (let i = 0; i < len; i++) {
    array[i] = f(i, array);
  }
  return array;
};
var isArray = Array.isArray;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/observable.js
var ObservableV2 = class {
  constructor() {
    this._observers = create();
  }
  /**
   * @template {keyof EVENTS & string} NAME
   * @param {NAME} name
   * @param {EVENTS[NAME]} f
   */
  on(name, f) {
    setIfUndefined(
      this._observers,
      /** @type {string} */
      name,
      create2
    ).add(f);
    return f;
  }
  /**
   * @template {keyof EVENTS & string} NAME
   * @param {NAME} name
   * @param {EVENTS[NAME]} f
   */
  once(name, f) {
    const _f = (...args2) => {
      this.off(
        name,
        /** @type {any} */
        _f
      );
      f(...args2);
    };
    this.on(
      name,
      /** @type {any} */
      _f
    );
  }
  /**
   * @template {keyof EVENTS & string} NAME
   * @param {NAME} name
   * @param {EVENTS[NAME]} f
   */
  off(name, f) {
    const observers = this._observers.get(name);
    if (observers !== void 0) {
      observers.delete(f);
      if (observers.size === 0) {
        this._observers.delete(name);
      }
    }
  }
  /**
   * Emit a named event. All registered event listeners that listen to the
   * specified name will receive the event.
   *
   * @todo This should catch exceptions
   *
   * @template {keyof EVENTS & string} NAME
   * @param {NAME} name The event name.
   * @param {Parameters<EVENTS[NAME]>} args The arguments that are applied to the event listener.
   */
  emit(name, args2) {
    return from((this._observers.get(name) || create()).values()).forEach((f) => f(...args2));
  }
  destroy() {
    this._observers = create();
  }
};
var Observable = class {
  constructor() {
    this._observers = create();
  }
  /**
   * @param {N} name
   * @param {function} f
   */
  on(name, f) {
    setIfUndefined(this._observers, name, create2).add(f);
  }
  /**
   * @param {N} name
   * @param {function} f
   */
  once(name, f) {
    const _f = (...args2) => {
      this.off(name, _f);
      f(...args2);
    };
    this.on(name, _f);
  }
  /**
   * @param {N} name
   * @param {function} f
   */
  off(name, f) {
    const observers = this._observers.get(name);
    if (observers !== void 0) {
      observers.delete(f);
      if (observers.size === 0) {
        this._observers.delete(name);
      }
    }
  }
  /**
   * Emit a named event. All registered event listeners that listen to the
   * specified name will receive the event.
   *
   * @todo This should catch exceptions
   *
   * @param {N} name The event name.
   * @param {Array<any>} args The arguments that are applied to the event listener.
   */
  emit(name, args2) {
    return from((this._observers.get(name) || create()).values()).forEach((f) => f(...args2));
  }
  destroy() {
    this._observers = create();
  }
};

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/math.js
var floor = Math.floor;
var abs = Math.abs;
var min = (a, b) => a < b ? a : b;
var max = (a, b) => a > b ? a : b;
var isNaN = Number.isNaN;
var isNegativeZero = (n) => n !== 0 ? n < 0 : 1 / n < 0;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/binary.js
var BIT1 = 1;
var BIT2 = 2;
var BIT3 = 4;
var BIT4 = 8;
var BIT6 = 32;
var BIT7 = 64;
var BIT8 = 128;
var BIT18 = 1 << 17;
var BIT19 = 1 << 18;
var BIT20 = 1 << 19;
var BIT21 = 1 << 20;
var BIT22 = 1 << 21;
var BIT23 = 1 << 22;
var BIT24 = 1 << 23;
var BIT25 = 1 << 24;
var BIT26 = 1 << 25;
var BIT27 = 1 << 26;
var BIT28 = 1 << 27;
var BIT29 = 1 << 28;
var BIT30 = 1 << 29;
var BIT31 = 1 << 30;
var BIT32 = 1 << 31;
var BITS5 = 31;
var BITS6 = 63;
var BITS7 = 127;
var BITS17 = BIT18 - 1;
var BITS18 = BIT19 - 1;
var BITS19 = BIT20 - 1;
var BITS20 = BIT21 - 1;
var BITS21 = BIT22 - 1;
var BITS22 = BIT23 - 1;
var BITS23 = BIT24 - 1;
var BITS24 = BIT25 - 1;
var BITS25 = BIT26 - 1;
var BITS26 = BIT27 - 1;
var BITS27 = BIT28 - 1;
var BITS28 = BIT29 - 1;
var BITS29 = BIT30 - 1;
var BITS30 = BIT31 - 1;
var BITS31 = 2147483647;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/number.js
var MAX_SAFE_INTEGER = Number.MAX_SAFE_INTEGER;
var MIN_SAFE_INTEGER = Number.MIN_SAFE_INTEGER;
var LOWEST_INT32 = 1 << 31;
var isInteger = Number.isInteger || ((num) => typeof num === "number" && isFinite(num) && floor(num) === num);
var isNaN2 = Number.isNaN;
var parseInt2 = Number.parseInt;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/string.js
var fromCharCode = String.fromCharCode;
var fromCodePoint = String.fromCodePoint;
var MAX_UTF16_CHARACTER = fromCharCode(65535);
var toLowerCase = (s) => s.toLowerCase();
var trimLeftRegex = /^\s*/g;
var trimLeft = (s) => s.replace(trimLeftRegex, "");
var fromCamelCaseRegex = /([A-Z])/g;
var fromCamelCase = (s, separator) => trimLeft(s.replace(fromCamelCaseRegex, (match2) => `${separator}${toLowerCase(match2)}`));
var _encodeUtf8Polyfill = (str) => {
  const encodedString = unescape(encodeURIComponent(str));
  const len = encodedString.length;
  const buf = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    buf[i] = /** @type {number} */
    encodedString.codePointAt(i);
  }
  return buf;
};
var utf8TextEncoder = (
  /** @type {TextEncoder} */
  typeof TextEncoder !== "undefined" ? new TextEncoder() : null
);
var _encodeUtf8Native = (str) => utf8TextEncoder.encode(str);
var encodeUtf8 = utf8TextEncoder ? _encodeUtf8Native : _encodeUtf8Polyfill;
var utf8TextDecoder = typeof TextDecoder === "undefined" ? null : new TextDecoder("utf-8", { fatal: true, ignoreBOM: true });
if (utf8TextDecoder && utf8TextDecoder.decode(new Uint8Array()).length === 1) {
  utf8TextDecoder = null;
}
var repeat = (source, n) => unfold(n, () => source).join("");

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/encoding.js
var Encoder = class {
  constructor() {
    this.cpos = 0;
    this.cbuf = new Uint8Array(100);
    this.bufs = [];
  }
};
var createEncoder = () => new Encoder();
var length = (encoder) => {
  let len = encoder.cpos;
  for (let i = 0; i < encoder.bufs.length; i++) {
    len += encoder.bufs[i].length;
  }
  return len;
};
var toUint8Array = (encoder) => {
  const uint8arr = new Uint8Array(length(encoder));
  let curPos = 0;
  for (let i = 0; i < encoder.bufs.length; i++) {
    const d = encoder.bufs[i];
    uint8arr.set(d, curPos);
    curPos += d.length;
  }
  uint8arr.set(new Uint8Array(encoder.cbuf.buffer, 0, encoder.cpos), curPos);
  return uint8arr;
};
var verifyLen = (encoder, len) => {
  const bufferLen = encoder.cbuf.length;
  if (bufferLen - encoder.cpos < len) {
    encoder.bufs.push(new Uint8Array(encoder.cbuf.buffer, 0, encoder.cpos));
    encoder.cbuf = new Uint8Array(max(bufferLen, len) * 2);
    encoder.cpos = 0;
  }
};
var write = (encoder, num) => {
  const bufferLen = encoder.cbuf.length;
  if (encoder.cpos === bufferLen) {
    encoder.bufs.push(encoder.cbuf);
    encoder.cbuf = new Uint8Array(bufferLen * 2);
    encoder.cpos = 0;
  }
  encoder.cbuf[encoder.cpos++] = num;
};
var writeUint8 = write;
var writeVarUint = (encoder, num) => {
  while (num > BITS7) {
    write(encoder, BIT8 | BITS7 & num);
    num = floor(num / 128);
  }
  write(encoder, BITS7 & num);
};
var writeVarInt = (encoder, num) => {
  const isNegative = isNegativeZero(num);
  if (isNegative) {
    num = -num;
  }
  write(encoder, (num > BITS6 ? BIT8 : 0) | (isNegative ? BIT7 : 0) | BITS6 & num);
  num = floor(num / 64);
  while (num > 0) {
    write(encoder, (num > BITS7 ? BIT8 : 0) | BITS7 & num);
    num = floor(num / 128);
  }
};
var _strBuffer = new Uint8Array(3e4);
var _maxStrBSize = _strBuffer.length / 3;
var _writeVarStringNative = (encoder, str) => {
  if (str.length < _maxStrBSize) {
    const written = utf8TextEncoder.encodeInto(str, _strBuffer).written || 0;
    writeVarUint(encoder, written);
    for (let i = 0; i < written; i++) {
      write(encoder, _strBuffer[i]);
    }
  } else {
    writeVarUint8Array(encoder, encodeUtf8(str));
  }
};
var _writeVarStringPolyfill = (encoder, str) => {
  const encodedString = unescape(encodeURIComponent(str));
  const len = encodedString.length;
  writeVarUint(encoder, len);
  for (let i = 0; i < len; i++) {
    write(
      encoder,
      /** @type {number} */
      encodedString.codePointAt(i)
    );
  }
};
var writeVarString = utf8TextEncoder && /** @type {any} */
utf8TextEncoder.encodeInto ? _writeVarStringNative : _writeVarStringPolyfill;
var writeUint8Array = (encoder, uint8Array) => {
  const bufferLen = encoder.cbuf.length;
  const cpos = encoder.cpos;
  const leftCopyLen = min(bufferLen - cpos, uint8Array.length);
  const rightCopyLen = uint8Array.length - leftCopyLen;
  encoder.cbuf.set(uint8Array.subarray(0, leftCopyLen), cpos);
  encoder.cpos += leftCopyLen;
  if (rightCopyLen > 0) {
    encoder.bufs.push(encoder.cbuf);
    encoder.cbuf = new Uint8Array(max(bufferLen * 2, rightCopyLen));
    encoder.cbuf.set(uint8Array.subarray(leftCopyLen));
    encoder.cpos = rightCopyLen;
  }
};
var writeVarUint8Array = (encoder, uint8Array) => {
  writeVarUint(encoder, uint8Array.byteLength);
  writeUint8Array(encoder, uint8Array);
};
var writeOnDataView = (encoder, len) => {
  verifyLen(encoder, len);
  const dview = new DataView(encoder.cbuf.buffer, encoder.cpos, len);
  encoder.cpos += len;
  return dview;
};
var writeFloat32 = (encoder, num) => writeOnDataView(encoder, 4).setFloat32(0, num, false);
var writeFloat64 = (encoder, num) => writeOnDataView(encoder, 8).setFloat64(0, num, false);
var writeBigInt64 = (encoder, num) => (
  /** @type {any} */
  writeOnDataView(encoder, 8).setBigInt64(0, num, false)
);
var floatTestBed = new DataView(new ArrayBuffer(4));
var isFloat32 = (num) => {
  floatTestBed.setFloat32(0, num);
  return floatTestBed.getFloat32(0) === num;
};
var writeAny = (encoder, data) => {
  switch (typeof data) {
    case "string":
      write(encoder, 119);
      writeVarString(encoder, data);
      break;
    case "number":
      if (isInteger(data) && abs(data) <= BITS31) {
        write(encoder, 125);
        writeVarInt(encoder, data);
      } else if (isFloat32(data)) {
        write(encoder, 124);
        writeFloat32(encoder, data);
      } else {
        write(encoder, 123);
        writeFloat64(encoder, data);
      }
      break;
    case "bigint":
      write(encoder, 122);
      writeBigInt64(encoder, data);
      break;
    case "object":
      if (data === null) {
        write(encoder, 126);
      } else if (isArray(data)) {
        write(encoder, 117);
        writeVarUint(encoder, data.length);
        for (let i = 0; i < data.length; i++) {
          writeAny(encoder, data[i]);
        }
      } else if (data instanceof Uint8Array) {
        write(encoder, 116);
        writeVarUint8Array(encoder, data);
      } else {
        write(encoder, 118);
        const keys2 = Object.keys(data);
        writeVarUint(encoder, keys2.length);
        for (let i = 0; i < keys2.length; i++) {
          const key = keys2[i];
          writeVarString(encoder, key);
          writeAny(encoder, data[key]);
        }
      }
      break;
    case "boolean":
      write(encoder, data ? 120 : 121);
      break;
    default:
      write(encoder, 127);
  }
};
var RleEncoder = class extends Encoder {
  /**
   * @param {function(Encoder, T):void} writer
   */
  constructor(writer) {
    super();
    this.w = writer;
    this.s = null;
    this.count = 0;
  }
  /**
   * @param {T} v
   */
  write(v) {
    if (this.s === v) {
      this.count++;
    } else {
      if (this.count > 0) {
        writeVarUint(this, this.count - 1);
      }
      this.count = 1;
      this.w(this, v);
      this.s = v;
    }
  }
};
var flushUintOptRleEncoder = (encoder) => {
  if (encoder.count > 0) {
    writeVarInt(encoder.encoder, encoder.count === 1 ? encoder.s : -encoder.s);
    if (encoder.count > 1) {
      writeVarUint(encoder.encoder, encoder.count - 2);
    }
  }
};
var UintOptRleEncoder = class {
  constructor() {
    this.encoder = new Encoder();
    this.s = 0;
    this.count = 0;
  }
  /**
   * @param {number} v
   */
  write(v) {
    if (this.s === v) {
      this.count++;
    } else {
      flushUintOptRleEncoder(this);
      this.count = 1;
      this.s = v;
    }
  }
  /**
   * Flush the encoded state and transform this to a Uint8Array.
   *
   * Note that this should only be called once.
   */
  toUint8Array() {
    flushUintOptRleEncoder(this);
    return toUint8Array(this.encoder);
  }
};
var flushIntDiffOptRleEncoder = (encoder) => {
  if (encoder.count > 0) {
    const encodedDiff = encoder.diff * 2 + (encoder.count === 1 ? 0 : 1);
    writeVarInt(encoder.encoder, encodedDiff);
    if (encoder.count > 1) {
      writeVarUint(encoder.encoder, encoder.count - 2);
    }
  }
};
var IntDiffOptRleEncoder = class {
  constructor() {
    this.encoder = new Encoder();
    this.s = 0;
    this.count = 0;
    this.diff = 0;
  }
  /**
   * @param {number} v
   */
  write(v) {
    if (this.diff === v - this.s) {
      this.s = v;
      this.count++;
    } else {
      flushIntDiffOptRleEncoder(this);
      this.count = 1;
      this.diff = v - this.s;
      this.s = v;
    }
  }
  /**
   * Flush the encoded state and transform this to a Uint8Array.
   *
   * Note that this should only be called once.
   */
  toUint8Array() {
    flushIntDiffOptRleEncoder(this);
    return toUint8Array(this.encoder);
  }
};
var StringEncoder = class {
  constructor() {
    this.sarr = [];
    this.s = "";
    this.lensE = new UintOptRleEncoder();
  }
  /**
   * @param {string} string
   */
  write(string) {
    this.s += string;
    if (this.s.length > 19) {
      this.sarr.push(this.s);
      this.s = "";
    }
    this.lensE.write(string.length);
  }
  toUint8Array() {
    const encoder = new Encoder();
    this.sarr.push(this.s);
    this.s = "";
    writeVarString(encoder, this.sarr.join(""));
    writeUint8Array(encoder, this.lensE.toUint8Array());
    return toUint8Array(encoder);
  }
};

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/error.js
var create3 = (s) => new Error(s);
var methodUnimplemented = () => {
  throw create3("Method unimplemented");
};
var unexpectedCase = () => {
  throw create3("Unexpected case");
};

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/decoding.js
var errorUnexpectedEndOfArray = create3("Unexpected end of array");
var errorIntegerOutOfRange = create3("Integer out of Range");
var subarray = (arr, begin, len) => {
  if (begin < 0 || len < 0 || begin + len > arr.length) {
    throw errorUnexpectedEndOfArray;
  }
  return new Uint8Array(arr.buffer, arr.byteOffset + begin, len);
};
var subdataview = (arr, begin, len) => {
  if (begin < 0 || len < 0 || begin + len > arr.length) {
    throw errorUnexpectedEndOfArray;
  }
  return new DataView(arr.buffer, arr.byteOffset + begin, len);
};
var Decoder = class {
  /**
   * @param {Uint8Array<Buf>} uint8Array Binary data to decode
   */
  constructor(uint8Array) {
    this.arr = uint8Array;
    this.pos = 0;
  }
};
var createDecoder = (uint8Array) => new Decoder(uint8Array);
var hasContent = (decoder) => decoder.pos !== decoder.arr.length;
var readUint8Array = (decoder, len) => {
  const view = subarray(decoder.arr, decoder.pos, len);
  decoder.pos += len;
  return view;
};
var readVarUint8Array = (decoder) => readUint8Array(decoder, readVarUint(decoder));
var readUint8 = (decoder) => decoder.arr[decoder.pos++];
var readVarUint = (decoder) => {
  let num = 0;
  let mult = 1;
  const len = decoder.arr.length;
  while (decoder.pos < len) {
    const r = decoder.arr[decoder.pos++];
    num = num + (r & BITS7) * mult;
    mult *= 128;
    if (r < BIT8) {
      return num;
    }
    if (num > MAX_SAFE_INTEGER) {
      throw errorIntegerOutOfRange;
    }
  }
  throw errorUnexpectedEndOfArray;
};
var readVarInt = (decoder) => {
  let r = decoder.arr[decoder.pos++];
  let num = r & BITS6;
  let mult = 64;
  const sign = (r & BIT7) > 0 ? -1 : 1;
  if ((r & BIT8) === 0) {
    return sign * num;
  }
  const len = decoder.arr.length;
  while (decoder.pos < len) {
    r = decoder.arr[decoder.pos++];
    num = num + (r & BITS7) * mult;
    mult *= 128;
    if (r < BIT8) {
      return sign * num;
    }
    if (num > MAX_SAFE_INTEGER) {
      throw errorIntegerOutOfRange;
    }
  }
  throw errorUnexpectedEndOfArray;
};
var _readVarStringPolyfill = (decoder) => {
  let remainingLen = readVarUint(decoder);
  if (remainingLen === 0) {
    return "";
  } else {
    let encodedString = String.fromCodePoint(readUint8(decoder));
    if (--remainingLen < 100) {
      while (remainingLen--) {
        encodedString += String.fromCodePoint(readUint8(decoder));
      }
    } else {
      while (remainingLen > 0) {
        const nextLen = remainingLen < 1e4 ? remainingLen : 1e4;
        const bytes = decoder.arr.subarray(decoder.pos, decoder.pos + nextLen);
        decoder.pos += nextLen;
        encodedString += String.fromCodePoint.apply(
          null,
          /** @type {any} */
          bytes
        );
        remainingLen -= nextLen;
      }
    }
    return decodeURIComponent(escape(encodedString));
  }
};
var _readVarStringNative = (decoder) => (
  /** @type any */
  utf8TextDecoder.decode(readVarUint8Array(decoder))
);
var readVarString = utf8TextDecoder ? _readVarStringNative : _readVarStringPolyfill;
var readFromDataView = (decoder, len) => {
  const dv = subdataview(decoder.arr, decoder.pos, len);
  decoder.pos += len;
  return dv;
};
var readFloat32 = (decoder) => readFromDataView(decoder, 4).getFloat32(0, false);
var readFloat64 = (decoder) => readFromDataView(decoder, 8).getFloat64(0, false);
var readBigInt64 = (decoder) => (
  /** @type {any} */
  readFromDataView(decoder, 8).getBigInt64(0, false)
);
var readAnyLookupTable = [
  (decoder) => void 0,
  // CASE 127: undefined
  (decoder) => null,
  // CASE 126: null
  readVarInt,
  // CASE 125: integer
  readFloat32,
  // CASE 124: float32
  readFloat64,
  // CASE 123: float64
  readBigInt64,
  // CASE 122: bigint
  (decoder) => false,
  // CASE 121: boolean (false)
  (decoder) => true,
  // CASE 120: boolean (true)
  readVarString,
  // CASE 119: string
  (decoder) => {
    const len = readVarUint(decoder);
    const obj = {};
    for (let i = 0; i < len; i++) {
      const key = readVarString(decoder);
      obj[key] = readAny(decoder);
    }
    return obj;
  },
  (decoder) => {
    const len = readVarUint(decoder);
    const arr = [];
    for (let i = 0; i < len; i++) {
      arr.push(readAny(decoder));
    }
    return arr;
  },
  readVarUint8Array
  // CASE 116: Uint8Array
];
var readAny = (decoder) => readAnyLookupTable[127 - readUint8(decoder)](decoder);
var RleDecoder = class extends Decoder {
  /**
   * @param {Uint8Array} uint8Array
   * @param {function(Decoder):T} reader
   */
  constructor(uint8Array, reader) {
    super(uint8Array);
    this.reader = reader;
    this.s = null;
    this.count = 0;
  }
  read() {
    if (this.count === 0) {
      this.s = this.reader(this);
      if (hasContent(this)) {
        this.count = readVarUint(this) + 1;
      } else {
        this.count = -1;
      }
    }
    this.count--;
    return (
      /** @type {T} */
      this.s
    );
  }
};
var UintOptRleDecoder = class extends Decoder {
  /**
   * @param {Uint8Array} uint8Array
   */
  constructor(uint8Array) {
    super(uint8Array);
    this.s = 0;
    this.count = 0;
  }
  read() {
    if (this.count === 0) {
      this.s = readVarInt(this);
      const isNegative = isNegativeZero(this.s);
      this.count = 1;
      if (isNegative) {
        this.s = -this.s;
        this.count = readVarUint(this) + 2;
      }
    }
    this.count--;
    return (
      /** @type {number} */
      this.s
    );
  }
};
var IntDiffOptRleDecoder = class extends Decoder {
  /**
   * @param {Uint8Array} uint8Array
   */
  constructor(uint8Array) {
    super(uint8Array);
    this.s = 0;
    this.count = 0;
    this.diff = 0;
  }
  /**
   * @return {number}
   */
  read() {
    if (this.count === 0) {
      const diff3 = readVarInt(this);
      const hasCount = diff3 & 1;
      this.diff = floor(diff3 / 2);
      this.count = 1;
      if (hasCount) {
        this.count = readVarUint(this) + 2;
      }
    }
    this.s += this.diff;
    this.count--;
    return this.s;
  }
};
var StringDecoder = class {
  /**
   * @param {Uint8Array} uint8Array
   */
  constructor(uint8Array) {
    this.decoder = new UintOptRleDecoder(uint8Array);
    this.str = readVarString(this.decoder);
    this.spos = 0;
  }
  /**
   * @return {string}
   */
  read() {
    const end = this.spos + this.decoder.read();
    const res = this.str.slice(this.spos, end);
    this.spos = end;
    return res;
  }
};

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/webcrypto.js
var subtle = crypto.subtle;
var getRandomValues = crypto.getRandomValues.bind(crypto);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/random.js
var uint32 = () => getRandomValues(new Uint32Array(1))[0];
var uuidv4Template = "10000000-1000-4000-8000" + -1e11;
var uuidv4 = () => uuidv4Template.replace(
  /[018]/g,
  /** @param {number} c */
  (c) => (c ^ uint32() & 15 >> c / 4).toString(16)
);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/time.js
var getUnixTime = Date.now;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/promise.js
var create4 = (f) => (
  /** @type {Promise<T>} */
  new Promise(f)
);
var all = Promise.all.bind(Promise);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/conditions.js
var undefinedToNull = (v) => v === void 0 ? null : v;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/storage.js
var VarStoragePolyfill = class {
  constructor() {
    this.map = /* @__PURE__ */ new Map();
  }
  /**
   * @param {string} key
   * @param {any} newValue
   */
  setItem(key, newValue) {
    this.map.set(key, newValue);
  }
  /**
   * @param {string} key
   */
  getItem(key) {
    return this.map.get(key);
  }
};
var _localStorage = new VarStoragePolyfill();
var usePolyfill = true;
try {
  if (typeof localStorage !== "undefined" && localStorage) {
    _localStorage = localStorage;
    usePolyfill = false;
  }
} catch (e) {
}
var varStorage = _localStorage;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/trait/equality.js
var EqualityTraitSymbol = Symbol("Equality");
var equals = (a, b) => a === b || !!a?.[EqualityTraitSymbol]?.(b) || false;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/object.js
var isObject = (o) => typeof o === "object";
var assign = Object.assign;
var keys = Object.keys;
var forEach = (obj, f) => {
  for (const key in obj) {
    f(obj[key], key);
  }
};
var size = (obj) => keys(obj).length;
var isEmpty = (obj) => {
  for (const _k in obj) {
    return false;
  }
  return true;
};
var every2 = (obj, f) => {
  for (const key in obj) {
    if (!f(obj[key], key)) {
      return false;
    }
  }
  return true;
};
var hasProperty = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);
var equalFlat = (a, b) => a === b || size(a) === size(b) && every2(a, (val, key) => (val !== void 0 || hasProperty(b, key)) && equals(b[key], val));
var freeze = Object.freeze;
var deepFreeze = (o) => {
  for (const key in o) {
    const c = o[key];
    if (typeof c === "object" || typeof c === "function") {
      deepFreeze(o[key]);
    }
  }
  return freeze(o);
};

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/function.js
var callAll = (fs, args2, i = 0) => {
  try {
    for (; i < fs.length; i++) {
      fs[i](...args2);
    }
  } finally {
    if (i < fs.length) {
      callAll(fs, args2, i + 1);
    }
  }
};
var id = (a) => a;
var equalityDeep = (a, b) => {
  if (a === b) {
    return true;
  }
  if (a == null || b == null || a.constructor !== b.constructor && (a.constructor || Object) !== (b.constructor || Object)) {
    return false;
  }
  if (a[EqualityTraitSymbol] != null) {
    return a[EqualityTraitSymbol](b);
  }
  switch (a.constructor) {
    case ArrayBuffer:
      a = new Uint8Array(a);
      b = new Uint8Array(b);
    case Uint8Array: {
      if (a.byteLength !== b.byteLength) {
        return false;
      }
      for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) {
          return false;
        }
      }
      break;
    }
    case Set: {
      if (a.size !== b.size) {
        return false;
      }
      for (const value of a) {
        if (!b.has(value)) {
          return false;
        }
      }
      break;
    }
    case Map: {
      if (a.size !== b.size) {
        return false;
      }
      for (const key of a.keys()) {
        if (!b.has(key) || !equalityDeep(a.get(key), b.get(key))) {
          return false;
        }
      }
      break;
    }
    case void 0:
    case Object:
      if (size(a) !== size(b)) {
        return false;
      }
      for (const key in a) {
        if (!hasProperty(a, key) || !equalityDeep(a[key], b[key])) {
          return false;
        }
      }
      break;
    case Array:
      if (a.length !== b.length) {
        return false;
      }
      for (let i = 0; i < a.length; i++) {
        if (!equalityDeep(a[i], b[i])) {
          return false;
        }
      }
      break;
    default:
      return false;
  }
  return true;
};
var isOneOf = (value, options) => options.includes(value);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/environment.js
var isNode = typeof process !== "undefined" && process.release && /node|io\.js/.test(process.release.name) && Object.prototype.toString.call(typeof process !== "undefined" ? process : 0) === "[object process]";
var isMac = typeof navigator !== "undefined" ? /Mac/.test(navigator.platform) : false;
var params;
var args = [];
var computeParams = () => {
  if (params === void 0) {
    if (isNode) {
      params = create();
      const pargs = process.argv;
      let currParamName = null;
      for (let i = 0; i < pargs.length; i++) {
        const parg = pargs[i];
        if (parg[0] === "-") {
          if (currParamName !== null) {
            params.set(currParamName, "");
          }
          currParamName = parg;
        } else {
          if (currParamName !== null) {
            params.set(currParamName, parg);
            currParamName = null;
          } else {
            args.push(parg);
          }
        }
      }
      if (currParamName !== null) {
        params.set(currParamName, "");
      }
    } else if (typeof location === "object") {
      params = create();
      (location.search || "?").slice(1).split("&").forEach((kv) => {
        if (kv.length !== 0) {
          const [key, value] = kv.split("=");
          params.set(`--${fromCamelCase(key, "-")}`, value);
          params.set(`-${fromCamelCase(key, "-")}`, value);
        }
      });
    } else {
      params = create();
    }
  }
  return params;
};
var hasParam = (name) => computeParams().has(name);
var getVariable = (name) => isNode ? undefinedToNull(process.env[name.toUpperCase().replaceAll("-", "_")]) : undefinedToNull(varStorage.getItem(name));
var hasConf = (name) => hasParam("--" + name) || getVariable(name) !== null;
var production = hasConf("production");
var forceColor = isNode && isOneOf(process.env.FORCE_COLOR, ["true", "1", "2"]);
var supportsColor = forceColor || !hasParam("--no-colors") && // @todo deprecate --no-colors
!hasConf("no-color") && (!isNode || process.stdout.isTTY) && (!isNode || hasParam("--color") || getVariable("COLORTERM") !== null || (getVariable("TERM") || "").includes("color"));

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/buffer.js
var createUint8ArrayFromLen = (len) => new Uint8Array(len);
var copyUint8Array = (uint8Array) => {
  const newBuf = createUint8ArrayFromLen(uint8Array.byteLength);
  newBuf.set(uint8Array);
  return newBuf;
};

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/pair.js
var Pair = class {
  /**
   * @param {L} left
   * @param {R} right
   */
  constructor(left, right) {
    this.left = left;
    this.right = right;
  }
};
var create5 = (left, right) => new Pair(left, right);
var forEach2 = (arr, f) => arr.forEach((p) => f(p.left, p.right));

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/prng.js
var bool = (gen) => gen.next() >= 0.5;
var int53 = (gen, min2, max2) => floor(gen.next() * (max2 + 1 - min2) + min2);
var int32 = (gen, min2, max2) => floor(gen.next() * (max2 + 1 - min2) + min2);
var int31 = (gen, min2, max2) => int32(gen, min2, max2);
var letter = (gen) => fromCharCode(int31(gen, 97, 122));
var word = (gen, minLen = 0, maxLen = 20) => {
  const len = int31(gen, minLen, maxLen);
  let str = "";
  for (let i = 0; i < len; i++) {
    str += letter(gen);
  }
  return str;
};
var oneOf = (gen, array) => array[int31(gen, 0, array.length - 1)];

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/schema.js
var schemaSymbol = Symbol("0schema");
var ValidationError = class {
  constructor() {
    this._rerrs = [];
  }
  /**
   * @param {string?} path
   * @param {string} expected
   * @param {string} has
   * @param {string?} message
   */
  extend(path, expected, has, message = null) {
    this._rerrs.push({ path, expected, has, message });
  }
  toString() {
    const s = [];
    for (let i = this._rerrs.length - 1; i > 0; i--) {
      const r = this._rerrs[i];
      s.push(repeat(" ", (this._rerrs.length - i) * 2) + `${r.path != null ? `[${r.path}] ` : ""}${r.has} doesn't match ${r.expected}. ${r.message}`);
    }
    return s.join("\n");
  }
};
var shapeExtends = (a, b) => {
  if (a === b)
    return true;
  if (a == null || b == null || a.constructor !== b.constructor)
    return false;
  if (a[EqualityTraitSymbol])
    return equals(a, b);
  if (isArray(a)) {
    return every(
      a,
      (aitem) => some(b, (bitem) => shapeExtends(aitem, bitem))
    );
  } else if (isObject(a)) {
    return every2(
      a,
      (aitem, akey) => shapeExtends(aitem, b[akey])
    );
  }
  return false;
};
var Schema = class {
  // this.shape must not be defined on Schema. Otherwise typecheck on metatypes (e.g. $$object) won't work as expected anymore
  /**
   * If true, the more things are added to the shape the more objects this schema will accept (e.g.
   * union). By default, the more objects are added, the the fewer objects this schema will accept.
   * @protected
   */
  static _dilutes = false;
  /**
   * @param {Schema<any>} other
   */
  extends(other) {
    let [a, b] = [
      /** @type {any} */
      this.shape,
      /** @type {any} */
      other.shape
    ];
    if (
      /** @type {typeof Schema<any>} */
      this.constructor._dilutes
    )
      [b, a] = [a, b];
    return shapeExtends(a, b);
  }
  /**
   * Overwrite this when necessary. By default, we only check the `shape` property which every shape
   * should have.
   * @param {Schema<any>} other
   */
  equals(other) {
    return this.constructor === other.constructor && equalityDeep(this.shape, other.shape);
  }
  [schemaSymbol]() {
    return true;
  }
  /**
   * @param {object} other
   */
  [EqualityTraitSymbol](other) {
    return this.equals(
      /** @type {any} */
      other
    );
  }
  /**
   * Use `schema.validate(obj)` with a typed parameter that is already of typed to be an instance of
   * Schema. Validate will check the structure of the parameter and return true iff the instance
   * really is an instance of Schema.
   *
   * @param {T} o
   * @return {boolean}
   */
  validate(o) {
    return this.check(o);
  }
  /* c8 ignore start */
  /**
   * Similar to validate, but this method accepts untyped parameters.
   *
   * @param {any} _o
   * @param {ValidationError} [_err]
   * @return {_o is T}
   */
  check(_o, _err) {
    methodUnimplemented();
  }
  /* c8 ignore stop */
  /**
   * @type {Schema<T?>}
   */
  get nullable() {
    return $union(this, $null);
  }
  /**
   * @type {$Optional<Schema<T>>}
   */
  get optional() {
    return new $Optional(
      /** @type {Schema<T>} */
      this
    );
  }
  /**
   * Cast a variable to a specific type. Returns the casted value, or throws an exception otherwise.
   * Use this if you know that the type is of a specific type and you just want to convince the type
   * system.
   *
   * **Do not rely on these error messages!**
   * Performs an assertion check only if not in a production environment.
   *
   * @template OO
   * @param {OO} o
   * @return {Extract<OO, T> extends never ? T : (OO extends Array<never> ? T : Extract<OO,T>)}
   */
  cast(o) {
    assert(o, this);
    return (
      /** @type {any} */
      o
    );
  }
  /**
   * EXPECTO PATRONUM!! 🪄
   * This function protects against type errors. Though it may not work in the real world.
   *
   * "After all this time?"
   * "Always." - Snape, talking about type safety
   *
   * Ensures that a variable is a a specific type. Returns the value, or throws an exception if the assertion check failed.
   * Use this if you know that the type is of a specific type and you just want to convince the type
   * system.
   *
   * Can be useful when defining lambdas: `s.lambda(s.$number, s.$void).expect((n) => n + 1)`
   *
   * **Do not rely on these error messages!**
   * Performs an assertion check if not in a production environment.
   *
   * @param {T} o
   * @return {o extends T ? T : never}
   */
  expect(o) {
    assert(o, this);
    return o;
  }
};
var $ConstructedBy = class extends Schema {
  /**
   * @param {C} c
   * @param {((o:Instance<C>)=>boolean)|null} check
   */
  constructor(c, check) {
    super();
    this.shape = c;
    this._c = check;
  }
  /**
   * @param {any} o
   * @param {ValidationError} [err]
   * @return {o is C extends ((...args:any[]) => infer T) ? T : (C extends (new (...args:any[]) => any) ? InstanceType<C> : never)} o
   */
  check(o, err = void 0) {
    const c = o?.constructor === this.shape && (this._c == null || this._c(o));
    !c && err?.extend(null, this.shape.name, o?.constructor.name, o?.constructor !== this.shape ? "Constructor match failed" : "Check failed");
    return c;
  }
};
var $constructedBy = (c, check = null) => new $ConstructedBy(c, check);
var $$constructedBy = $constructedBy($ConstructedBy);
var $Custom = class extends Schema {
  /**
   * @param {(o:any) => boolean} check
   */
  constructor(check) {
    super();
    this.shape = check;
  }
  /**
   * @param {any} o
   * @param {ValidationError} err
   * @return {o is any}
   */
  check(o, err) {
    const c = this.shape(o);
    !c && err?.extend(null, "custom prop", o?.constructor.name, "failed to check custom prop");
    return c;
  }
};
var $custom = (check) => new $Custom(check);
var $$custom = $constructedBy($Custom);
var $Literal = class extends Schema {
  /**
   * @param {Array<T>} literals
   */
  constructor(literals) {
    super();
    this.shape = literals;
  }
  /**
   *
   * @param {any} o
   * @param {ValidationError} [err]
   * @return {o is T}
   */
  check(o, err) {
    const c = this.shape.some((a) => a === o);
    !c && err?.extend(null, this.shape.join(" | "), o.toString());
    return c;
  }
};
var $literal = (...literals) => new $Literal(literals);
var $$literal = $constructedBy($Literal);
var _regexEscape = (
  /** @type {any} */
  RegExp.escape || /** @type {(str:string) => string} */
  ((str) => str.replace(/[().|&,$^[\]]/g, (s) => "\\" + s))
);
var _schemaStringTemplateToRegex = (s) => {
  if ($string.check(s)) {
    return [_regexEscape(s)];
  }
  if ($$literal.check(s)) {
    return (
      /** @type {Array<string|number>} */
      s.shape.map((v) => v + "")
    );
  }
  if ($$number.check(s)) {
    return ["[+-]?\\d+.?\\d*"];
  }
  if ($$string.check(s)) {
    return [".*"];
  }
  if ($$union.check(s)) {
    return s.shape.map(_schemaStringTemplateToRegex).flat(1);
  }
  unexpectedCase();
};
var $StringTemplate = class extends Schema {
  /**
   * @param {T} shape
   */
  constructor(shape) {
    super();
    this.shape = shape;
    this._r = new RegExp("^" + shape.map(_schemaStringTemplateToRegex).map((opts) => `(${opts.join("|")})`).join("") + "$");
  }
  /**
   * @param {any} o
   * @param {ValidationError} [err]
   * @return {o is CastStringTemplateArgsToTemplate<T>}
   */
  check(o, err) {
    const c = this._r.exec(o) != null;
    !c && err?.extend(null, this._r.toString(), o.toString(), "String doesn't match string template.");
    return c;
  }
};
var $$stringTemplate = $constructedBy($StringTemplate);
var isOptionalSymbol = Symbol("optional");
var $Optional = class extends Schema {
  /**
   * @param {S} shape
   */
  constructor(shape) {
    super();
    this.shape = shape;
  }
  /**
   * @param {any} o
   * @param {ValidationError} [err]
   * @return {o is (Unwrap<S>|undefined)}
   */
  check(o, err) {
    const c = o === void 0 || this.shape.check(o);
    !c && err?.extend(null, "undefined (optional)", "()");
    return c;
  }
  get [isOptionalSymbol]() {
    return true;
  }
};
var $$optional = $constructedBy($Optional);
var $Never = class extends Schema {
  /**
   * @param {any} _o
   * @param {ValidationError} [err]
   * @return {_o is never}
   */
  check(_o, err) {
    err?.extend(null, "never", typeof _o);
    return false;
  }
};
var $never = new $Never();
var $$never = $constructedBy($Never);
var $Object = class _$Object extends Schema {
  /**
   * @param {S} shape
   * @param {boolean} partial
   */
  constructor(shape, partial = false) {
    super();
    this.shape = shape;
    this._isPartial = partial;
  }
  static _dilutes = true;
  /**
   * @type {Schema<Partial<$ObjectToType<S>>>}
   */
  get partial() {
    return new _$Object(this.shape, true);
  }
  /**
   * @param {any} o
   * @param {ValidationError} err
   * @return {o is $ObjectToType<S>}
   */
  check(o, err) {
    if (o == null) {
      err?.extend(null, "object", "null");
      return false;
    }
    return every2(this.shape, (vv, vk) => {
      const c = this._isPartial && !hasProperty(o, vk) || vv.check(o[vk], err);
      !c && err?.extend(vk.toString(), vv.toString(), typeof o[vk], "Object property does not match");
      return c;
    });
  }
};
var $object = (def) => (
  /** @type {any} */
  new $Object(def)
);
var $$object = $constructedBy($Object);
var $objectAny = $custom((o) => o != null && (o.constructor === Object || o.constructor == null));
var $Record = class extends Schema {
  /**
   * @param {Keys} keys
   * @param {Values} values
   */
  constructor(keys2, values) {
    super();
    this.shape = {
      keys: keys2,
      values
    };
  }
  /**
   * @param {any} o
   * @param {ValidationError} err
   * @return {o is { [key in Unwrap<Keys>]: Unwrap<Values> }}
   */
  check(o, err) {
    return o != null && every2(o, (vv, vk) => {
      const ck = this.shape.keys.check(vk, err);
      !ck && err?.extend(vk + "", "Record", typeof o, ck ? "Key doesn't match schema" : "Value doesn't match value");
      return ck && this.shape.values.check(vv, err);
    });
  }
};
var $record = (keys2, values) => new $Record(keys2, values);
var $$record = $constructedBy($Record);
var $Tuple = class extends Schema {
  /**
   * @param {S} shape
   */
  constructor(shape) {
    super();
    this.shape = shape;
  }
  /**
   * @param {any} o
   * @param {ValidationError} err
   * @return {o is { [K in keyof S]: S[K] extends Schema<infer Type> ? Type : never }}
   */
  check(o, err) {
    return o != null && every2(this.shape, (vv, vk) => {
      const c = (
        /** @type {Schema<any>} */
        vv.check(o[vk], err)
      );
      !c && err?.extend(vk.toString(), "Tuple", typeof vv);
      return c;
    });
  }
};
var $tuple = (...def) => new $Tuple(def);
var $$tuple = $constructedBy($Tuple);
var $Array = class extends Schema {
  /**
   * @param {Array<S>} v
   */
  constructor(v) {
    super();
    this.shape = v.length === 1 ? v[0] : new $Union(v);
  }
  /**
   * @param {any} o
   * @param {ValidationError} [err]
   * @return {o is Array<S extends Schema<infer T> ? T : never>} o
   */
  check(o, err) {
    const c = isArray(o) && every(o, (oi) => this.shape.check(oi));
    !c && err?.extend(null, "Array", "");
    return c;
  }
};
var $array = (...def) => new $Array(def);
var $$array = $constructedBy($Array);
var $arrayAny = $custom((o) => isArray(o));
var $InstanceOf = class extends Schema {
  /**
   * @param {new (...args:any) => T} constructor
   * @param {((o:T) => boolean)|null} check
   */
  constructor(constructor, check) {
    super();
    this.shape = constructor;
    this._c = check;
  }
  /**
   * @param {any} o
   * @param {ValidationError} err
   * @return {o is T}
   */
  check(o, err) {
    const c = o instanceof this.shape && (this._c == null || this._c(o));
    !c && err?.extend(null, this.shape.name, o?.constructor.name);
    return c;
  }
};
var $instanceOf = (c, check = null) => new $InstanceOf(c, check);
var $$instanceOf = $constructedBy($InstanceOf);
var $$schema = $instanceOf(Schema);
var $Lambda = class extends Schema {
  /**
   * @param {Args} args
   */
  constructor(args2) {
    super();
    this.len = args2.length - 1;
    this.args = $tuple(...args2.slice(-1));
    this.res = args2[this.len];
  }
  /**
   * @param {any} f
   * @param {ValidationError} err
   * @return {f is _LArgsToLambdaDef<Args>}
   */
  check(f, err) {
    const c = f.constructor === Function && f.length <= this.len;
    !c && err?.extend(null, "function", typeof f);
    return c;
  }
};
var $$lambda = $constructedBy($Lambda);
var $function = $custom((o) => typeof o === "function");
var $Intersection = class extends Schema {
  /**
   * @param {T} v
   */
  constructor(v) {
    super();
    this.shape = v;
  }
  /**
   * @param {any} o
   * @param {ValidationError} [err]
   * @return {o is Intersect<UnwrapArray<T>>}
   */
  check(o, err) {
    const c = every(this.shape, (check) => check.check(o, err));
    !c && err?.extend(null, "Intersectinon", typeof o);
    return c;
  }
};
var $$intersect = $constructedBy($Intersection, (o) => o.shape.length > 0);
var $Union = class extends Schema {
  static _dilutes = true;
  /**
   * @param {Array<Schema<S>>} v
   */
  constructor(v) {
    super();
    this.shape = v;
  }
  /**
   * @param {any} o
   * @param {ValidationError} [err]
   * @return {o is S}
   */
  check(o, err) {
    const c = some(this.shape, (vv) => vv.check(o, err));
    err?.extend(null, "Union", typeof o);
    return c;
  }
};
var $union = (...schemas) => schemas.findIndex(($s) => $$union.check($s)) >= 0 ? $union(...schemas.map(($s) => $($s)).map(($s) => $$union.check($s) ? $s.shape : [$s]).flat(1)) : schemas.length === 1 ? schemas[0] : new $Union(schemas);
var $$union = (
  /** @type {Schema<$Union<any>>} */
  $constructedBy($Union)
);
var _t = () => true;
var $any = $custom(_t);
var $$any = (
  /** @type {Schema<Schema<any>>} */
  $constructedBy($Custom, (o) => o.shape === _t)
);
var $bigint = $custom((o) => typeof o === "bigint");
var $$bigint = (
  /** @type {Schema<Schema<BigInt>>} */
  $custom((o) => o === $bigint)
);
var $symbol = $custom((o) => typeof o === "symbol");
var $$symbol = (
  /** @type {Schema<Schema<Symbol>>} */
  $custom((o) => o === $symbol)
);
var $number = $custom((o) => typeof o === "number");
var $$number = (
  /** @type {Schema<Schema<number>>} */
  $custom((o) => o === $number)
);
var $string = $custom((o) => typeof o === "string");
var $$string = (
  /** @type {Schema<Schema<string>>} */
  $custom((o) => o === $string)
);
var $boolean = $custom((o) => typeof o === "boolean");
var $$boolean = (
  /** @type {Schema<Schema<Boolean>>} */
  $custom((o) => o === $boolean)
);
var $undefined = $literal(void 0);
var $$undefined = (
  /** @type {Schema<Schema<undefined>>} */
  $constructedBy($Literal, (o) => o.shape.length === 1 && o.shape[0] === void 0)
);
var $void = $literal(void 0);
var $null = $literal(null);
var $$null = (
  /** @type {Schema<Schema<null>>} */
  $constructedBy($Literal, (o) => o.shape.length === 1 && o.shape[0] === null)
);
var $uint8Array = $constructedBy(Uint8Array);
var $$uint8Array = (
  /** @type {Schema<Schema<Uint8Array>>} */
  $constructedBy($ConstructedBy, (o) => o.shape === Uint8Array)
);
var $primitive = $union($number, $string, $null, $undefined, $bigint, $boolean, $symbol);
var $json = (() => {
  const $jsonArr = (
    /** @type {$Array<$any>} */
    $array($any)
  );
  const $jsonRecord = (
    /** @type {$Record<$string,$any>} */
    $record($string, $any)
  );
  const $json2 = $union($number, $string, $null, $boolean, $jsonArr, $jsonRecord);
  $jsonArr.shape = $json2;
  $jsonRecord.shape.values = $json2;
  return $json2;
})();
var $ = (o) => {
  if ($$schema.check(o)) {
    return (
      /** @type {any} */
      o
    );
  } else if ($objectAny.check(o)) {
    const o2 = {};
    for (const k in o) {
      o2[k] = $(o[k]);
    }
    return (
      /** @type {any} */
      $object(o2)
    );
  } else if ($arrayAny.check(o)) {
    return (
      /** @type {any} */
      $union(...o.map($))
    );
  } else if ($primitive.check(o)) {
    return (
      /** @type {any} */
      $literal(o)
    );
  } else if ($function.check(o)) {
    return (
      /** @type {any} */
      $constructedBy(
        /** @type {any} */
        o
      )
    );
  }
  unexpectedCase();
};
var assert = production ? () => {
} : (o, schema) => {
  const err = new ValidationError();
  if (!schema.check(o, err)) {
    throw create3(`Expected value to be of type ${schema.constructor.name}.
${err.toString()}`);
  }
};
var PatternMatcher = class {
  /**
   * @param {Schema<State>} [$state]
   */
  constructor($state) {
    this.patterns = [];
    this.$state = $state;
  }
  /**
   * @template P
   * @template R
   * @param {P} pattern
   * @param {(o:NoInfer<Unwrap<ReadSchema<P>>>,s:State)=>R} handler
   * @return {PatternMatcher<State,Patterns|Pattern<Unwrap<ReadSchema<P>>,R>>}
   */
  if(pattern, handler) {
    this.patterns.push({ if: $(pattern), h: handler });
    return this;
  }
  /**
   * @template R
   * @param {(o:any,s:State)=>R} h
   */
  else(h) {
    return this.if($any, h);
  }
  /**
   * @return {State extends undefined
   *   ? <In extends Unwrap<Patterns['if']>>(o:In,state?:undefined)=>PatternMatchResult<Patterns,In>
   *   : <In extends Unwrap<Patterns['if']>>(o:In,state:State)=>PatternMatchResult<Patterns,In>}
   */
  done() {
    return (
      /** @type {any} */
      (o, s) => {
        for (let i = 0; i < this.patterns.length; i++) {
          const p = this.patterns[i];
          if (p.if.check(o)) {
            return p.h(o, s);
          }
        }
        throw create3("Unhandled pattern");
      }
    );
  }
};
var match = (state) => new PatternMatcher(
  /** @type {any} */
  state
);
var _random = (
  /** @type {any} */
  match(
    /** @type {Schema<prng.PRNG>} */
    $any
  ).if($$number, (_o, gen) => int53(gen, MIN_SAFE_INTEGER, MAX_SAFE_INTEGER)).if($$string, (_o, gen) => word(gen)).if($$boolean, (_o, gen) => bool(gen)).if($$bigint, (_o, gen) => BigInt(int53(gen, MIN_SAFE_INTEGER, MAX_SAFE_INTEGER))).if($$union, (o, gen) => random(gen, oneOf(gen, o.shape))).if($$object, (o, gen) => {
    const res = {};
    for (const k in o.shape) {
      let prop = o.shape[k];
      if ($$optional.check(prop)) {
        if (bool(gen)) {
          continue;
        }
        prop = prop.shape;
      }
      res[k] = _random(prop, gen);
    }
    return res;
  }).if($$array, (o, gen) => {
    const arr = [];
    const n = int32(gen, 0, 42);
    for (let i = 0; i < n; i++) {
      arr.push(random(gen, o.shape));
    }
    return arr;
  }).if($$literal, (o, gen) => {
    return oneOf(gen, o.shape);
  }).if($$null, (o, gen) => {
    return null;
  }).if($$lambda, (o, gen) => {
    const res = random(gen, o.res);
    return () => res;
  }).if($$any, (o, gen) => random(gen, oneOf(gen, [
    $number,
    $string,
    $null,
    $undefined,
    $bigint,
    $boolean,
    $array($number),
    $record($union("a", "b", "c"), $number)
  ]))).if($$record, (o, gen) => {
    const res = {};
    const keysN = int53(gen, 0, 3);
    for (let i = 0; i < keysN; i++) {
      const key = random(gen, o.shape.keys);
      const val = random(gen, o.shape.values);
      res[key] = val;
    }
    return res;
  }).done()
);
var random = (gen, schema) => (
  /** @type {any} */
  _random($(schema), gen)
);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/dom.js
var doc = (
  /** @type {Document} */
  typeof document !== "undefined" ? document : {}
);
var createElement = (name) => doc.createElement(name);
var createDocumentFragment = () => doc.createDocumentFragment();
var $fragment = $custom((el) => el.nodeType === DOCUMENT_FRAGMENT_NODE);
var createTextNode = (text2) => doc.createTextNode(text2);
var domParser = (
  /** @type {DOMParser} */
  typeof DOMParser !== "undefined" ? new DOMParser() : null
);
var setAttributes = (el, attrs) => {
  forEach2(attrs, (key, value) => {
    if (value === false) {
      el.removeAttribute(key);
    } else if (value === true) {
      el.setAttribute(key, "");
    } else {
      el.setAttribute(key, value);
    }
  });
  return el;
};
var fragment = (children) => {
  const fragment2 = createDocumentFragment();
  for (let i = 0; i < children.length; i++) {
    appendChild(fragment2, children[i]);
  }
  return fragment2;
};
var append = (parent, nodes) => {
  appendChild(parent, fragment(nodes));
  return parent;
};
var element = (name, attrs = [], children = []) => append(setAttributes(createElement(name), attrs), children);
var $element = $custom((el) => el.nodeType === ELEMENT_NODE);
var text = createTextNode;
var $text = $custom((el) => el.nodeType === TEXT_NODE);
var mapToStyleString = (m) => map(m, (value, key) => `${key}:${value};`).join("");
var appendChild = (parent, child) => parent.appendChild(child);
var ELEMENT_NODE = doc.ELEMENT_NODE;
var TEXT_NODE = doc.TEXT_NODE;
var CDATA_SECTION_NODE = doc.CDATA_SECTION_NODE;
var COMMENT_NODE = doc.COMMENT_NODE;
var DOCUMENT_NODE = doc.DOCUMENT_NODE;
var DOCUMENT_TYPE_NODE = doc.DOCUMENT_TYPE_NODE;
var DOCUMENT_FRAGMENT_NODE = doc.DOCUMENT_FRAGMENT_NODE;
var $node = $custom((el) => el.nodeType === DOCUMENT_NODE);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/symbol.js
var create6 = Symbol;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/logging.common.js
var BOLD = create6();
var UNBOLD = create6();
var BLUE = create6();
var GREY = create6();
var GREEN = create6();
var RED = create6();
var PURPLE = create6();
var ORANGE = create6();
var UNCOLOR = create6();
var computeNoColorLoggingArgs = (args2) => {
  if (args2.length === 1 && args2[0]?.constructor === Function) {
    args2 = /** @type {Array<string|Symbol|Object|number>} */
    /** @type {[function]} */
    args2[0]();
  }
  const strBuilder = [];
  const logArgs = [];
  let i = 0;
  for (; i < args2.length; i++) {
    const arg = args2[i];
    if (arg === void 0) {
      break;
    } else if (arg.constructor === String || arg.constructor === Number) {
      strBuilder.push(arg);
    } else if (arg.constructor === Object) {
      break;
    }
  }
  if (i > 0) {
    logArgs.push(strBuilder.join(""));
  }
  for (; i < args2.length; i++) {
    const arg = args2[i];
    if (!(arg instanceof Symbol)) {
      logArgs.push(arg);
    }
  }
  return logArgs;
};
var lastLoggingTime = getUnixTime();

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/logging.js
var _browserStyleMap = {
  [BOLD]: create5("font-weight", "bold"),
  [UNBOLD]: create5("font-weight", "normal"),
  [BLUE]: create5("color", "blue"),
  [GREEN]: create5("color", "green"),
  [GREY]: create5("color", "grey"),
  [RED]: create5("color", "red"),
  [PURPLE]: create5("color", "purple"),
  [ORANGE]: create5("color", "orange"),
  // not well supported in chrome when debugging node with inspector - TODO: deprecate
  [UNCOLOR]: create5("color", "black")
};
var computeBrowserLoggingArgs = (args2) => {
  if (args2.length === 1 && args2[0]?.constructor === Function) {
    args2 = /** @type {Array<string|Symbol|Object|number>} */
    /** @type {[function]} */
    args2[0]();
  }
  const strBuilder = [];
  const styles = [];
  const currentStyle = create();
  let logArgs = [];
  let i = 0;
  for (; i < args2.length; i++) {
    const arg = args2[i];
    const style = _browserStyleMap[arg];
    if (style !== void 0) {
      currentStyle.set(style.left, style.right);
    } else {
      if (arg === void 0) {
        break;
      }
      if (arg.constructor === String || arg.constructor === Number) {
        const style2 = mapToStyleString(currentStyle);
        if (i > 0 || style2.length > 0) {
          strBuilder.push("%c" + arg);
          styles.push(style2);
        } else {
          strBuilder.push(arg);
        }
      } else {
        break;
      }
    }
  }
  if (i > 0) {
    logArgs = styles;
    logArgs.unshift(strBuilder.join(""));
  }
  for (; i < args2.length; i++) {
    const arg = args2[i];
    if (!(arg instanceof Symbol)) {
      logArgs.push(arg);
    }
  }
  return logArgs;
};
var computeLoggingArgs = supportsColor ? computeBrowserLoggingArgs : computeNoColorLoggingArgs;
var print = (...args2) => {
  console.log(...computeLoggingArgs(args2));
  vconsoles.forEach((vc) => vc.print(args2));
};
var warn = (...args2) => {
  console.warn(...computeLoggingArgs(args2));
  args2.unshift(ORANGE);
  vconsoles.forEach((vc) => vc.print(args2));
};
var vconsoles = create2();

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/iterator.js
var createIterator = (next) => ({
  /**
   * @return {IterableIterator<T>}
   */
  [Symbol.iterator]() {
    return this;
  },
  // @ts-ignore
  next
});
var iteratorFilter = (iterator, filter) => createIterator(() => {
  let res;
  do {
    res = iterator.next();
  } while (!res.done && !filter(res.value));
  return res;
});
var iteratorMap = (iterator, fmap) => createIterator(() => {
  const { done, value } = iterator.next();
  return { done, value: done ? void 0 : fmap(value) };
});

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/yjs/dist/yjs.mjs
var DeleteItem = class {
  /**
   * @param {number} clock
   * @param {number} len
   */
  constructor(clock, len) {
    this.clock = clock;
    this.len = len;
  }
};
var DeleteSet = class {
  constructor() {
    this.clients = /* @__PURE__ */ new Map();
  }
};
var iterateDeletedStructs = (transaction, ds, f) => ds.clients.forEach((deletes, clientid) => {
  const structs = (
    /** @type {Array<GC|Item>} */
    transaction.doc.store.clients.get(clientid)
  );
  if (structs != null) {
    const lastStruct = structs[structs.length - 1];
    const clockState = lastStruct.id.clock + lastStruct.length;
    for (let i = 0, del2 = deletes[i]; i < deletes.length && del2.clock < clockState; del2 = deletes[++i]) {
      iterateStructs(transaction, structs, del2.clock, del2.len, f);
    }
  }
});
var findIndexDS = (dis, clock) => {
  let left = 0;
  let right = dis.length - 1;
  while (left <= right) {
    const midindex = floor((left + right) / 2);
    const mid = dis[midindex];
    const midclock = mid.clock;
    if (midclock <= clock) {
      if (clock < midclock + mid.len) {
        return midindex;
      }
      left = midindex + 1;
    } else {
      right = midindex - 1;
    }
  }
  return null;
};
var isDeleted = (ds, id2) => {
  const dis = ds.clients.get(id2.client);
  return dis !== void 0 && findIndexDS(dis, id2.clock) !== null;
};
var sortAndMergeDeleteSet = (ds) => {
  ds.clients.forEach((dels) => {
    dels.sort((a, b) => a.clock - b.clock);
    let i, j;
    for (i = 1, j = 1; i < dels.length; i++) {
      const left = dels[j - 1];
      const right = dels[i];
      if (left.clock + left.len >= right.clock) {
        dels[j - 1] = new DeleteItem(left.clock, max(left.len, right.clock + right.len - left.clock));
      } else {
        if (j < i) {
          dels[j] = right;
        }
        j++;
      }
    }
    dels.length = j;
  });
};
var mergeDeleteSets = (dss) => {
  const merged = new DeleteSet();
  for (let dssI = 0; dssI < dss.length; dssI++) {
    dss[dssI].clients.forEach((delsLeft, client) => {
      if (!merged.clients.has(client)) {
        const dels = delsLeft.slice();
        for (let i = dssI + 1; i < dss.length; i++) {
          appendTo(dels, dss[i].clients.get(client) || []);
        }
        merged.clients.set(client, dels);
      }
    });
  }
  sortAndMergeDeleteSet(merged);
  return merged;
};
var addToDeleteSet = (ds, client, clock, length2) => {
  setIfUndefined(ds.clients, client, () => (
    /** @type {Array<DeleteItem>} */
    []
  )).push(new DeleteItem(clock, length2));
};
var createDeleteSet = () => new DeleteSet();
var createDeleteSetFromStructStore = (ss) => {
  const ds = createDeleteSet();
  ss.clients.forEach((structs, client) => {
    const dsitems = [];
    for (let i = 0; i < structs.length; i++) {
      const struct = structs[i];
      if (struct.deleted) {
        const clock = struct.id.clock;
        let len = struct.length;
        if (i + 1 < structs.length) {
          for (let next = structs[i + 1]; i + 1 < structs.length && next.deleted; next = structs[++i + 1]) {
            len += next.length;
          }
        }
        dsitems.push(new DeleteItem(clock, len));
      }
    }
    if (dsitems.length > 0) {
      ds.clients.set(client, dsitems);
    }
  });
  return ds;
};
var writeDeleteSet = (encoder, ds) => {
  writeVarUint(encoder.restEncoder, ds.clients.size);
  from(ds.clients.entries()).sort((a, b) => b[0] - a[0]).forEach(([client, dsitems]) => {
    encoder.resetDsCurVal();
    writeVarUint(encoder.restEncoder, client);
    const len = dsitems.length;
    writeVarUint(encoder.restEncoder, len);
    for (let i = 0; i < len; i++) {
      const item = dsitems[i];
      encoder.writeDsClock(item.clock);
      encoder.writeDsLen(item.len);
    }
  });
};
var readDeleteSet = (decoder) => {
  const ds = new DeleteSet();
  const numClients = readVarUint(decoder.restDecoder);
  for (let i = 0; i < numClients; i++) {
    decoder.resetDsCurVal();
    const client = readVarUint(decoder.restDecoder);
    const numberOfDeletes = readVarUint(decoder.restDecoder);
    if (numberOfDeletes > 0) {
      const dsField = setIfUndefined(ds.clients, client, () => (
        /** @type {Array<DeleteItem>} */
        []
      ));
      for (let i2 = 0; i2 < numberOfDeletes; i2++) {
        dsField.push(new DeleteItem(decoder.readDsClock(), decoder.readDsLen()));
      }
    }
  }
  return ds;
};
var readAndApplyDeleteSet = (decoder, transaction, store) => {
  const unappliedDS = new DeleteSet();
  const numClients = readVarUint(decoder.restDecoder);
  for (let i = 0; i < numClients; i++) {
    decoder.resetDsCurVal();
    const client = readVarUint(decoder.restDecoder);
    const numberOfDeletes = readVarUint(decoder.restDecoder);
    const structs = store.clients.get(client) || [];
    const state = getState(store, client);
    for (let i2 = 0; i2 < numberOfDeletes; i2++) {
      const clock = decoder.readDsClock();
      const clockEnd = clock + decoder.readDsLen();
      if (clock < state) {
        if (state < clockEnd) {
          addToDeleteSet(unappliedDS, client, state, clockEnd - state);
        }
        let index = findIndexSS(structs, clock);
        let struct = structs[index];
        if (!struct.deleted && struct.id.clock < clock) {
          structs.splice(index + 1, 0, splitItem(transaction, struct, clock - struct.id.clock));
          index++;
        }
        while (index < structs.length) {
          struct = structs[index++];
          if (struct.id.clock < clockEnd) {
            if (!struct.deleted) {
              if (clockEnd < struct.id.clock + struct.length) {
                structs.splice(index, 0, splitItem(transaction, struct, clockEnd - struct.id.clock));
              }
              struct.delete(transaction);
            }
          } else {
            break;
          }
        }
      } else {
        addToDeleteSet(unappliedDS, client, clock, clockEnd - clock);
      }
    }
  }
  if (unappliedDS.clients.size > 0) {
    const ds = new UpdateEncoderV2();
    writeVarUint(ds.restEncoder, 0);
    writeDeleteSet(ds, unappliedDS);
    return ds.toUint8Array();
  }
  return null;
};
var generateNewClientId = uint32;
var Doc = class _Doc extends ObservableV2 {
  /**
   * @param {DocOpts} opts configuration
   */
  constructor({ guid = uuidv4(), collectionid = null, gc = true, gcFilter = () => true, meta = null, autoLoad = false, shouldLoad = true } = {}) {
    super();
    this.gc = gc;
    this.gcFilter = gcFilter;
    this.clientID = generateNewClientId();
    this.guid = guid;
    this.collectionid = collectionid;
    this.share = /* @__PURE__ */ new Map();
    this.store = new StructStore();
    this._transaction = null;
    this._transactionCleanups = [];
    this.subdocs = /* @__PURE__ */ new Set();
    this._item = null;
    this.shouldLoad = shouldLoad;
    this.autoLoad = autoLoad;
    this.meta = meta;
    this.isLoaded = false;
    this.isSynced = false;
    this.isDestroyed = false;
    this.whenLoaded = create4((resolve) => {
      this.on("load", () => {
        this.isLoaded = true;
        resolve(this);
      });
    });
    const provideSyncedPromise = () => create4((resolve) => {
      const eventHandler = (isSynced) => {
        if (isSynced === void 0 || isSynced === true) {
          this.off("sync", eventHandler);
          resolve();
        }
      };
      this.on("sync", eventHandler);
    });
    this.on("sync", (isSynced) => {
      if (isSynced === false && this.isSynced) {
        this.whenSynced = provideSyncedPromise();
      }
      this.isSynced = isSynced === void 0 || isSynced === true;
      if (this.isSynced && !this.isLoaded) {
        this.emit("load", [this]);
      }
    });
    this.whenSynced = provideSyncedPromise();
  }
  /**
   * Notify the parent document that you request to load data into this subdocument (if it is a subdocument).
   *
   * `load()` might be used in the future to request any provider to load the most current data.
   *
   * It is safe to call `load()` multiple times.
   */
  load() {
    const item = this._item;
    if (item !== null && !this.shouldLoad) {
      transact(
        /** @type {any} */
        item.parent.doc,
        (transaction) => {
          transaction.subdocsLoaded.add(this);
        },
        null,
        true
      );
    }
    this.shouldLoad = true;
  }
  getSubdocs() {
    return this.subdocs;
  }
  getSubdocGuids() {
    return new Set(from(this.subdocs).map((doc2) => doc2.guid));
  }
  /**
   * Changes that happen inside of a transaction are bundled. This means that
   * the observer fires _after_ the transaction is finished and that all changes
   * that happened inside of the transaction are sent as one message to the
   * other peers.
   *
   * @template T
   * @param {function(Transaction):T} f The function that should be executed as a transaction
   * @param {any} [origin] Origin of who started the transaction. Will be stored on transaction.origin
   * @return T
   *
   * @public
   */
  transact(f, origin = null) {
    return transact(this, f, origin);
  }
  /**
   * Define a shared data type.
   *
   * Multiple calls of `ydoc.get(name, TypeConstructor)` yield the same result
   * and do not overwrite each other. I.e.
   * `ydoc.get(name, Y.Array) === ydoc.get(name, Y.Array)`
   *
   * After this method is called, the type is also available on `ydoc.share.get(name)`.
   *
   * *Best Practices:*
   * Define all types right after the Y.Doc instance is created and store them in a separate object.
   * Also use the typed methods `getText(name)`, `getArray(name)`, ..
   *
   * @template {typeof AbstractType<any>} Type
   * @example
   *   const ydoc = new Y.Doc(..)
   *   const appState = {
   *     document: ydoc.getText('document')
   *     comments: ydoc.getArray('comments')
   *   }
   *
   * @param {string} name
   * @param {Type} TypeConstructor The constructor of the type definition. E.g. Y.Text, Y.Array, Y.Map, ...
   * @return {InstanceType<Type>} The created type. Constructed with TypeConstructor
   *
   * @public
   */
  get(name, TypeConstructor = (
    /** @type {any} */
    AbstractType
  )) {
    const type = setIfUndefined(this.share, name, () => {
      const t = new TypeConstructor();
      t._integrate(this, null);
      return t;
    });
    const Constr = type.constructor;
    if (TypeConstructor !== AbstractType && Constr !== TypeConstructor) {
      if (Constr === AbstractType) {
        const t = new TypeConstructor();
        t._map = type._map;
        type._map.forEach(
          /** @param {Item?} n */
          (n) => {
            for (; n !== null; n = n.left) {
              n.parent = t;
            }
          }
        );
        t._start = type._start;
        for (let n = t._start; n !== null; n = n.right) {
          n.parent = t;
        }
        t._length = type._length;
        this.share.set(name, t);
        t._integrate(this, null);
        return (
          /** @type {InstanceType<Type>} */
          t
        );
      } else {
        throw new Error(`Type with the name ${name} has already been defined with a different constructor`);
      }
    }
    return (
      /** @type {InstanceType<Type>} */
      type
    );
  }
  /**
   * @template T
   * @param {string} [name]
   * @return {YArray<T>}
   *
   * @public
   */
  getArray(name = "") {
    return (
      /** @type {YArray<T>} */
      this.get(name, YArray)
    );
  }
  /**
   * @param {string} [name]
   * @return {YText}
   *
   * @public
   */
  getText(name = "") {
    return this.get(name, YText);
  }
  /**
   * @template T
   * @param {string} [name]
   * @return {YMap<T>}
   *
   * @public
   */
  getMap(name = "") {
    return (
      /** @type {YMap<T>} */
      this.get(name, YMap)
    );
  }
  /**
   * @param {string} [name]
   * @return {YXmlElement}
   *
   * @public
   */
  getXmlElement(name = "") {
    return (
      /** @type {YXmlElement<{[key:string]:string}>} */
      this.get(name, YXmlElement)
    );
  }
  /**
   * @param {string} [name]
   * @return {YXmlFragment}
   *
   * @public
   */
  getXmlFragment(name = "") {
    return this.get(name, YXmlFragment);
  }
  /**
   * Converts the entire document into a js object, recursively traversing each yjs type
   * Doesn't log types that have not been defined (using ydoc.getType(..)).
   *
   * @deprecated Do not use this method and rather call toJSON directly on the shared types.
   *
   * @return {Object<string, any>}
   */
  toJSON() {
    const doc2 = {};
    this.share.forEach((value, key) => {
      doc2[key] = value.toJSON();
    });
    return doc2;
  }
  /**
   * Emit `destroy` event and unregister all event handlers.
   */
  destroy() {
    this.isDestroyed = true;
    from(this.subdocs).forEach((subdoc) => subdoc.destroy());
    const item = this._item;
    if (item !== null) {
      this._item = null;
      const content = (
        /** @type {ContentDoc} */
        item.content
      );
      content.doc = new _Doc({ guid: this.guid, ...content.opts, shouldLoad: false });
      content.doc._item = item;
      transact(
        /** @type {any} */
        item.parent.doc,
        (transaction) => {
          const doc2 = content.doc;
          if (!item.deleted) {
            transaction.subdocsAdded.add(doc2);
          }
          transaction.subdocsRemoved.add(this);
        },
        null,
        true
      );
    }
    this.emit("destroyed", [true]);
    this.emit("destroy", [this]);
    super.destroy();
  }
};
var DSDecoderV1 = class {
  /**
   * @param {decoding.Decoder} decoder
   */
  constructor(decoder) {
    this.restDecoder = decoder;
  }
  resetDsCurVal() {
  }
  /**
   * @return {number}
   */
  readDsClock() {
    return readVarUint(this.restDecoder);
  }
  /**
   * @return {number}
   */
  readDsLen() {
    return readVarUint(this.restDecoder);
  }
};
var UpdateDecoderV1 = class extends DSDecoderV1 {
  /**
   * @return {ID}
   */
  readLeftID() {
    return createID(readVarUint(this.restDecoder), readVarUint(this.restDecoder));
  }
  /**
   * @return {ID}
   */
  readRightID() {
    return createID(readVarUint(this.restDecoder), readVarUint(this.restDecoder));
  }
  /**
   * Read the next client id.
   * Use this in favor of readID whenever possible to reduce the number of objects created.
   */
  readClient() {
    return readVarUint(this.restDecoder);
  }
  /**
   * @return {number} info An unsigned 8-bit integer
   */
  readInfo() {
    return readUint8(this.restDecoder);
  }
  /**
   * @return {string}
   */
  readString() {
    return readVarString(this.restDecoder);
  }
  /**
   * @return {boolean} isKey
   */
  readParentInfo() {
    return readVarUint(this.restDecoder) === 1;
  }
  /**
   * @return {number} info An unsigned 8-bit integer
   */
  readTypeRef() {
    return readVarUint(this.restDecoder);
  }
  /**
   * Write len of a struct - well suited for Opt RLE encoder.
   *
   * @return {number} len
   */
  readLen() {
    return readVarUint(this.restDecoder);
  }
  /**
   * @return {any}
   */
  readAny() {
    return readAny(this.restDecoder);
  }
  /**
   * @return {Uint8Array}
   */
  readBuf() {
    return copyUint8Array(readVarUint8Array(this.restDecoder));
  }
  /**
   * Legacy implementation uses JSON parse. We use any-decoding in v2.
   *
   * @return {any}
   */
  readJSON() {
    return JSON.parse(readVarString(this.restDecoder));
  }
  /**
   * @return {string}
   */
  readKey() {
    return readVarString(this.restDecoder);
  }
};
var DSDecoderV2 = class {
  /**
   * @param {decoding.Decoder} decoder
   */
  constructor(decoder) {
    this.dsCurrVal = 0;
    this.restDecoder = decoder;
  }
  resetDsCurVal() {
    this.dsCurrVal = 0;
  }
  /**
   * @return {number}
   */
  readDsClock() {
    this.dsCurrVal += readVarUint(this.restDecoder);
    return this.dsCurrVal;
  }
  /**
   * @return {number}
   */
  readDsLen() {
    const diff3 = readVarUint(this.restDecoder) + 1;
    this.dsCurrVal += diff3;
    return diff3;
  }
};
var UpdateDecoderV2 = class extends DSDecoderV2 {
  /**
   * @param {decoding.Decoder} decoder
   */
  constructor(decoder) {
    super(decoder);
    this.keys = [];
    readVarUint(decoder);
    this.keyClockDecoder = new IntDiffOptRleDecoder(readVarUint8Array(decoder));
    this.clientDecoder = new UintOptRleDecoder(readVarUint8Array(decoder));
    this.leftClockDecoder = new IntDiffOptRleDecoder(readVarUint8Array(decoder));
    this.rightClockDecoder = new IntDiffOptRleDecoder(readVarUint8Array(decoder));
    this.infoDecoder = new RleDecoder(readVarUint8Array(decoder), readUint8);
    this.stringDecoder = new StringDecoder(readVarUint8Array(decoder));
    this.parentInfoDecoder = new RleDecoder(readVarUint8Array(decoder), readUint8);
    this.typeRefDecoder = new UintOptRleDecoder(readVarUint8Array(decoder));
    this.lenDecoder = new UintOptRleDecoder(readVarUint8Array(decoder));
  }
  /**
   * @return {ID}
   */
  readLeftID() {
    return new ID(this.clientDecoder.read(), this.leftClockDecoder.read());
  }
  /**
   * @return {ID}
   */
  readRightID() {
    return new ID(this.clientDecoder.read(), this.rightClockDecoder.read());
  }
  /**
   * Read the next client id.
   * Use this in favor of readID whenever possible to reduce the number of objects created.
   */
  readClient() {
    return this.clientDecoder.read();
  }
  /**
   * @return {number} info An unsigned 8-bit integer
   */
  readInfo() {
    return (
      /** @type {number} */
      this.infoDecoder.read()
    );
  }
  /**
   * @return {string}
   */
  readString() {
    return this.stringDecoder.read();
  }
  /**
   * @return {boolean}
   */
  readParentInfo() {
    return this.parentInfoDecoder.read() === 1;
  }
  /**
   * @return {number} An unsigned 8-bit integer
   */
  readTypeRef() {
    return this.typeRefDecoder.read();
  }
  /**
   * Write len of a struct - well suited for Opt RLE encoder.
   *
   * @return {number}
   */
  readLen() {
    return this.lenDecoder.read();
  }
  /**
   * @return {any}
   */
  readAny() {
    return readAny(this.restDecoder);
  }
  /**
   * @return {Uint8Array}
   */
  readBuf() {
    return readVarUint8Array(this.restDecoder);
  }
  /**
   * This is mainly here for legacy purposes.
   *
   * Initial we incoded objects using JSON. Now we use the much faster lib0/any-encoder. This method mainly exists for legacy purposes for the v1 encoder.
   *
   * @return {any}
   */
  readJSON() {
    return readAny(this.restDecoder);
  }
  /**
   * @return {string}
   */
  readKey() {
    const keyClock = this.keyClockDecoder.read();
    if (keyClock < this.keys.length) {
      return this.keys[keyClock];
    } else {
      const key = this.stringDecoder.read();
      this.keys.push(key);
      return key;
    }
  }
};
var DSEncoderV1 = class {
  constructor() {
    this.restEncoder = createEncoder();
  }
  toUint8Array() {
    return toUint8Array(this.restEncoder);
  }
  resetDsCurVal() {
  }
  /**
   * @param {number} clock
   */
  writeDsClock(clock) {
    writeVarUint(this.restEncoder, clock);
  }
  /**
   * @param {number} len
   */
  writeDsLen(len) {
    writeVarUint(this.restEncoder, len);
  }
};
var UpdateEncoderV1 = class extends DSEncoderV1 {
  /**
   * @param {ID} id
   */
  writeLeftID(id2) {
    writeVarUint(this.restEncoder, id2.client);
    writeVarUint(this.restEncoder, id2.clock);
  }
  /**
   * @param {ID} id
   */
  writeRightID(id2) {
    writeVarUint(this.restEncoder, id2.client);
    writeVarUint(this.restEncoder, id2.clock);
  }
  /**
   * Use writeClient and writeClock instead of writeID if possible.
   * @param {number} client
   */
  writeClient(client) {
    writeVarUint(this.restEncoder, client);
  }
  /**
   * @param {number} info An unsigned 8-bit integer
   */
  writeInfo(info) {
    writeUint8(this.restEncoder, info);
  }
  /**
   * @param {string} s
   */
  writeString(s) {
    writeVarString(this.restEncoder, s);
  }
  /**
   * @param {boolean} isYKey
   */
  writeParentInfo(isYKey) {
    writeVarUint(this.restEncoder, isYKey ? 1 : 0);
  }
  /**
   * @param {number} info An unsigned 8-bit integer
   */
  writeTypeRef(info) {
    writeVarUint(this.restEncoder, info);
  }
  /**
   * Write len of a struct - well suited for Opt RLE encoder.
   *
   * @param {number} len
   */
  writeLen(len) {
    writeVarUint(this.restEncoder, len);
  }
  /**
   * @param {any} any
   */
  writeAny(any2) {
    writeAny(this.restEncoder, any2);
  }
  /**
   * @param {Uint8Array} buf
   */
  writeBuf(buf) {
    writeVarUint8Array(this.restEncoder, buf);
  }
  /**
   * @param {any} embed
   */
  writeJSON(embed) {
    writeVarString(this.restEncoder, JSON.stringify(embed));
  }
  /**
   * @param {string} key
   */
  writeKey(key) {
    writeVarString(this.restEncoder, key);
  }
};
var DSEncoderV2 = class {
  constructor() {
    this.restEncoder = createEncoder();
    this.dsCurrVal = 0;
  }
  toUint8Array() {
    return toUint8Array(this.restEncoder);
  }
  resetDsCurVal() {
    this.dsCurrVal = 0;
  }
  /**
   * @param {number} clock
   */
  writeDsClock(clock) {
    const diff3 = clock - this.dsCurrVal;
    this.dsCurrVal = clock;
    writeVarUint(this.restEncoder, diff3);
  }
  /**
   * @param {number} len
   */
  writeDsLen(len) {
    if (len === 0) {
      unexpectedCase();
    }
    writeVarUint(this.restEncoder, len - 1);
    this.dsCurrVal += len;
  }
};
var UpdateEncoderV2 = class extends DSEncoderV2 {
  constructor() {
    super();
    this.keyMap = /* @__PURE__ */ new Map();
    this.keyClock = 0;
    this.keyClockEncoder = new IntDiffOptRleEncoder();
    this.clientEncoder = new UintOptRleEncoder();
    this.leftClockEncoder = new IntDiffOptRleEncoder();
    this.rightClockEncoder = new IntDiffOptRleEncoder();
    this.infoEncoder = new RleEncoder(writeUint8);
    this.stringEncoder = new StringEncoder();
    this.parentInfoEncoder = new RleEncoder(writeUint8);
    this.typeRefEncoder = new UintOptRleEncoder();
    this.lenEncoder = new UintOptRleEncoder();
  }
  toUint8Array() {
    const encoder = createEncoder();
    writeVarUint(encoder, 0);
    writeVarUint8Array(encoder, this.keyClockEncoder.toUint8Array());
    writeVarUint8Array(encoder, this.clientEncoder.toUint8Array());
    writeVarUint8Array(encoder, this.leftClockEncoder.toUint8Array());
    writeVarUint8Array(encoder, this.rightClockEncoder.toUint8Array());
    writeVarUint8Array(encoder, toUint8Array(this.infoEncoder));
    writeVarUint8Array(encoder, this.stringEncoder.toUint8Array());
    writeVarUint8Array(encoder, toUint8Array(this.parentInfoEncoder));
    writeVarUint8Array(encoder, this.typeRefEncoder.toUint8Array());
    writeVarUint8Array(encoder, this.lenEncoder.toUint8Array());
    writeUint8Array(encoder, toUint8Array(this.restEncoder));
    return toUint8Array(encoder);
  }
  /**
   * @param {ID} id
   */
  writeLeftID(id2) {
    this.clientEncoder.write(id2.client);
    this.leftClockEncoder.write(id2.clock);
  }
  /**
   * @param {ID} id
   */
  writeRightID(id2) {
    this.clientEncoder.write(id2.client);
    this.rightClockEncoder.write(id2.clock);
  }
  /**
   * @param {number} client
   */
  writeClient(client) {
    this.clientEncoder.write(client);
  }
  /**
   * @param {number} info An unsigned 8-bit integer
   */
  writeInfo(info) {
    this.infoEncoder.write(info);
  }
  /**
   * @param {string} s
   */
  writeString(s) {
    this.stringEncoder.write(s);
  }
  /**
   * @param {boolean} isYKey
   */
  writeParentInfo(isYKey) {
    this.parentInfoEncoder.write(isYKey ? 1 : 0);
  }
  /**
   * @param {number} info An unsigned 8-bit integer
   */
  writeTypeRef(info) {
    this.typeRefEncoder.write(info);
  }
  /**
   * Write len of a struct - well suited for Opt RLE encoder.
   *
   * @param {number} len
   */
  writeLen(len) {
    this.lenEncoder.write(len);
  }
  /**
   * @param {any} any
   */
  writeAny(any2) {
    writeAny(this.restEncoder, any2);
  }
  /**
   * @param {Uint8Array} buf
   */
  writeBuf(buf) {
    writeVarUint8Array(this.restEncoder, buf);
  }
  /**
   * This is mainly here for legacy purposes.
   *
   * Initial we incoded objects using JSON. Now we use the much faster lib0/any-encoder. This method mainly exists for legacy purposes for the v1 encoder.
   *
   * @param {any} embed
   */
  writeJSON(embed) {
    writeAny(this.restEncoder, embed);
  }
  /**
   * Property keys are often reused. For example, in y-prosemirror the key `bold` might
   * occur very often. For a 3d application, the key `position` might occur very often.
   *
   * We cache these keys in a Map and refer to them via a unique number.
   *
   * @param {string} key
   */
  writeKey(key) {
    const clock = this.keyMap.get(key);
    if (clock === void 0) {
      this.keyClockEncoder.write(this.keyClock++);
      this.stringEncoder.write(key);
    } else {
      this.keyClockEncoder.write(clock);
    }
  }
};
var writeStructs = (encoder, structs, client, clock) => {
  clock = max(clock, structs[0].id.clock);
  const startNewStructs = findIndexSS(structs, clock);
  writeVarUint(encoder.restEncoder, structs.length - startNewStructs);
  encoder.writeClient(client);
  writeVarUint(encoder.restEncoder, clock);
  const firstStruct = structs[startNewStructs];
  firstStruct.write(encoder, clock - firstStruct.id.clock);
  for (let i = startNewStructs + 1; i < structs.length; i++) {
    structs[i].write(encoder, 0);
  }
};
var writeClientsStructs = (encoder, store, _sm) => {
  const sm = /* @__PURE__ */ new Map();
  _sm.forEach((clock, client) => {
    if (getState(store, client) > clock) {
      sm.set(client, clock);
    }
  });
  getStateVector(store).forEach((_clock, client) => {
    if (!_sm.has(client)) {
      sm.set(client, 0);
    }
  });
  writeVarUint(encoder.restEncoder, sm.size);
  from(sm.entries()).sort((a, b) => b[0] - a[0]).forEach(([client, clock]) => {
    writeStructs(
      encoder,
      /** @type {Array<GC|Item>} */
      store.clients.get(client),
      client,
      clock
    );
  });
};
var readClientsStructRefs = (decoder, doc2) => {
  const clientRefs = create();
  const numOfStateUpdates = readVarUint(decoder.restDecoder);
  for (let i = 0; i < numOfStateUpdates; i++) {
    const numberOfStructs = readVarUint(decoder.restDecoder);
    const refs = new Array(numberOfStructs);
    const client = decoder.readClient();
    let clock = readVarUint(decoder.restDecoder);
    clientRefs.set(client, { i: 0, refs });
    for (let i2 = 0; i2 < numberOfStructs; i2++) {
      const info = decoder.readInfo();
      switch (BITS5 & info) {
        case 0: {
          const len = decoder.readLen();
          refs[i2] = new GC(createID(client, clock), len);
          clock += len;
          break;
        }
        case 10: {
          const len = readVarUint(decoder.restDecoder);
          refs[i2] = new Skip(createID(client, clock), len);
          clock += len;
          break;
        }
        default: {
          const cantCopyParentInfo = (info & (BIT7 | BIT8)) === 0;
          const struct = new Item(
            createID(client, clock),
            null,
            // left
            (info & BIT8) === BIT8 ? decoder.readLeftID() : null,
            // origin
            null,
            // right
            (info & BIT7) === BIT7 ? decoder.readRightID() : null,
            // right origin
            cantCopyParentInfo ? decoder.readParentInfo() ? doc2.get(decoder.readString()) : decoder.readLeftID() : null,
            // parent
            cantCopyParentInfo && (info & BIT6) === BIT6 ? decoder.readString() : null,
            // parentSub
            readItemContent(decoder, info)
            // item content
          );
          refs[i2] = struct;
          clock += struct.length;
        }
      }
    }
  }
  return clientRefs;
};
var integrateStructs = (transaction, store, clientsStructRefs) => {
  const stack = [];
  let clientsStructRefsIds = from(clientsStructRefs.keys()).sort((a, b) => a - b);
  if (clientsStructRefsIds.length === 0) {
    return null;
  }
  const getNextStructTarget = () => {
    if (clientsStructRefsIds.length === 0) {
      return null;
    }
    let nextStructsTarget = (
      /** @type {{i:number,refs:Array<GC|Item>}} */
      clientsStructRefs.get(clientsStructRefsIds[clientsStructRefsIds.length - 1])
    );
    while (nextStructsTarget.refs.length === nextStructsTarget.i) {
      clientsStructRefsIds.pop();
      if (clientsStructRefsIds.length > 0) {
        nextStructsTarget = /** @type {{i:number,refs:Array<GC|Item>}} */
        clientsStructRefs.get(clientsStructRefsIds[clientsStructRefsIds.length - 1]);
      } else {
        return null;
      }
    }
    return nextStructsTarget;
  };
  let curStructsTarget = getNextStructTarget();
  if (curStructsTarget === null) {
    return null;
  }
  const restStructs = new StructStore();
  const missingSV = /* @__PURE__ */ new Map();
  const updateMissingSv = (client, clock) => {
    const mclock = missingSV.get(client);
    if (mclock == null || mclock > clock) {
      missingSV.set(client, clock);
    }
  };
  let stackHead = (
    /** @type {any} */
    curStructsTarget.refs[
      /** @type {any} */
      curStructsTarget.i++
    ]
  );
  const state = /* @__PURE__ */ new Map();
  const addStackToRestSS = () => {
    for (const item of stack) {
      const client = item.id.client;
      const inapplicableItems = clientsStructRefs.get(client);
      if (inapplicableItems) {
        inapplicableItems.i--;
        restStructs.clients.set(client, inapplicableItems.refs.slice(inapplicableItems.i));
        clientsStructRefs.delete(client);
        inapplicableItems.i = 0;
        inapplicableItems.refs = [];
      } else {
        restStructs.clients.set(client, [item]);
      }
      clientsStructRefsIds = clientsStructRefsIds.filter((c) => c !== client);
    }
    stack.length = 0;
  };
  while (true) {
    if (stackHead.constructor !== Skip) {
      const localClock = setIfUndefined(state, stackHead.id.client, () => getState(store, stackHead.id.client));
      const offset = localClock - stackHead.id.clock;
      if (offset < 0) {
        stack.push(stackHead);
        updateMissingSv(stackHead.id.client, stackHead.id.clock - 1);
        addStackToRestSS();
      } else {
        const missing = stackHead.getMissing(transaction, store);
        if (missing !== null) {
          stack.push(stackHead);
          const structRefs = clientsStructRefs.get(
            /** @type {number} */
            missing
          ) || { refs: [], i: 0 };
          if (structRefs.refs.length === structRefs.i) {
            updateMissingSv(
              /** @type {number} */
              missing,
              getState(store, missing)
            );
            addStackToRestSS();
          } else {
            stackHead = structRefs.refs[structRefs.i++];
            continue;
          }
        } else if (offset === 0 || offset < stackHead.length) {
          stackHead.integrate(transaction, offset);
          state.set(stackHead.id.client, stackHead.id.clock + stackHead.length);
        }
      }
    }
    if (stack.length > 0) {
      stackHead = /** @type {GC|Item} */
      stack.pop();
    } else if (curStructsTarget !== null && curStructsTarget.i < curStructsTarget.refs.length) {
      stackHead = /** @type {GC|Item} */
      curStructsTarget.refs[curStructsTarget.i++];
    } else {
      curStructsTarget = getNextStructTarget();
      if (curStructsTarget === null) {
        break;
      } else {
        stackHead = /** @type {GC|Item} */
        curStructsTarget.refs[curStructsTarget.i++];
      }
    }
  }
  if (restStructs.clients.size > 0) {
    const encoder = new UpdateEncoderV2();
    writeClientsStructs(encoder, restStructs, /* @__PURE__ */ new Map());
    writeVarUint(encoder.restEncoder, 0);
    return { missing: missingSV, update: encoder.toUint8Array() };
  }
  return null;
};
var writeStructsFromTransaction = (encoder, transaction) => writeClientsStructs(encoder, transaction.doc.store, transaction.beforeState);
var readUpdateV2 = (decoder, ydoc, transactionOrigin, structDecoder = new UpdateDecoderV2(decoder)) => transact(ydoc, (transaction) => {
  transaction.local = false;
  let retry = false;
  const doc2 = transaction.doc;
  const store = doc2.store;
  const ss = readClientsStructRefs(structDecoder, doc2);
  const restStructs = integrateStructs(transaction, store, ss);
  const pending = store.pendingStructs;
  if (pending) {
    for (const [client, clock] of pending.missing) {
      if (clock < getState(store, client)) {
        retry = true;
        break;
      }
    }
    if (restStructs) {
      for (const [client, clock] of restStructs.missing) {
        const mclock = pending.missing.get(client);
        if (mclock == null || mclock > clock) {
          pending.missing.set(client, clock);
        }
      }
      pending.update = mergeUpdatesV2([pending.update, restStructs.update]);
    }
  } else {
    store.pendingStructs = restStructs;
  }
  const dsRest = readAndApplyDeleteSet(structDecoder, transaction, store);
  if (store.pendingDs) {
    const pendingDSUpdate = new UpdateDecoderV2(createDecoder(store.pendingDs));
    readVarUint(pendingDSUpdate.restDecoder);
    const dsRest2 = readAndApplyDeleteSet(pendingDSUpdate, transaction, store);
    if (dsRest && dsRest2) {
      store.pendingDs = mergeUpdatesV2([dsRest, dsRest2]);
    } else {
      store.pendingDs = dsRest || dsRest2;
    }
  } else {
    store.pendingDs = dsRest;
  }
  if (retry) {
    const update = (
      /** @type {{update: Uint8Array}} */
      store.pendingStructs.update
    );
    store.pendingStructs = null;
    applyUpdateV2(transaction.doc, update);
  }
}, transactionOrigin, false);
var applyUpdateV2 = (ydoc, update, transactionOrigin, YDecoder = UpdateDecoderV2) => {
  const decoder = createDecoder(update);
  readUpdateV2(decoder, ydoc, transactionOrigin, new YDecoder(decoder));
};
var applyUpdate = (ydoc, update, transactionOrigin) => applyUpdateV2(ydoc, update, transactionOrigin, UpdateDecoderV1);
var writeStateAsUpdate = (encoder, doc2, targetStateVector = /* @__PURE__ */ new Map()) => {
  writeClientsStructs(encoder, doc2.store, targetStateVector);
  writeDeleteSet(encoder, createDeleteSetFromStructStore(doc2.store));
};
var encodeStateAsUpdateV2 = (doc2, encodedTargetStateVector = new Uint8Array([0]), encoder = new UpdateEncoderV2()) => {
  const targetStateVector = decodeStateVector(encodedTargetStateVector);
  writeStateAsUpdate(encoder, doc2, targetStateVector);
  const updates = [encoder.toUint8Array()];
  if (doc2.store.pendingDs) {
    updates.push(doc2.store.pendingDs);
  }
  if (doc2.store.pendingStructs) {
    updates.push(diffUpdateV2(doc2.store.pendingStructs.update, encodedTargetStateVector));
  }
  if (updates.length > 1) {
    if (encoder.constructor === UpdateEncoderV1) {
      return mergeUpdates(updates.map((update, i) => i === 0 ? update : convertUpdateFormatV2ToV1(update)));
    } else if (encoder.constructor === UpdateEncoderV2) {
      return mergeUpdatesV2(updates);
    }
  }
  return updates[0];
};
var encodeStateAsUpdate = (doc2, encodedTargetStateVector) => encodeStateAsUpdateV2(doc2, encodedTargetStateVector, new UpdateEncoderV1());
var readStateVector = (decoder) => {
  const ss = /* @__PURE__ */ new Map();
  const ssLength = readVarUint(decoder.restDecoder);
  for (let i = 0; i < ssLength; i++) {
    const client = readVarUint(decoder.restDecoder);
    const clock = readVarUint(decoder.restDecoder);
    ss.set(client, clock);
  }
  return ss;
};
var decodeStateVector = (decodedState) => readStateVector(new DSDecoderV1(createDecoder(decodedState)));
var writeStateVector = (encoder, sv) => {
  writeVarUint(encoder.restEncoder, sv.size);
  from(sv.entries()).sort((a, b) => b[0] - a[0]).forEach(([client, clock]) => {
    writeVarUint(encoder.restEncoder, client);
    writeVarUint(encoder.restEncoder, clock);
  });
  return encoder;
};
var writeDocumentStateVector = (encoder, doc2) => writeStateVector(encoder, getStateVector(doc2.store));
var encodeStateVectorV2 = (doc2, encoder = new DSEncoderV2()) => {
  if (doc2 instanceof Map) {
    writeStateVector(encoder, doc2);
  } else {
    writeDocumentStateVector(encoder, doc2);
  }
  return encoder.toUint8Array();
};
var encodeStateVector = (doc2) => encodeStateVectorV2(doc2, new DSEncoderV1());
var EventHandler = class {
  constructor() {
    this.l = [];
  }
};
var createEventHandler = () => new EventHandler();
var addEventHandlerListener = (eventHandler, f) => eventHandler.l.push(f);
var removeEventHandlerListener = (eventHandler, f) => {
  const l = eventHandler.l;
  const len = l.length;
  eventHandler.l = l.filter((g) => f !== g);
  if (len === eventHandler.l.length) {
    console.error("[yjs] Tried to remove event handler that doesn't exist.");
  }
};
var callEventHandlerListeners = (eventHandler, arg0, arg1) => callAll(eventHandler.l, [arg0, arg1]);
var ID = class {
  /**
   * @param {number} client client id
   * @param {number} clock unique per client id, continuous number
   */
  constructor(client, clock) {
    this.client = client;
    this.clock = clock;
  }
};
var compareIDs = (a, b) => a === b || a !== null && b !== null && a.client === b.client && a.clock === b.clock;
var createID = (client, clock) => new ID(client, clock);
var writeID = (encoder, id2) => {
  writeVarUint(encoder, id2.client);
  writeVarUint(encoder, id2.clock);
};
var readID = (decoder) => createID(readVarUint(decoder), readVarUint(decoder));
var findRootTypeKey = (type) => {
  for (const [key, value] of type.doc.share.entries()) {
    if (value === type) {
      return key;
    }
  }
  throw unexpectedCase();
};
var isParentOf = (parent, child) => {
  while (child !== null) {
    if (child.parent === parent) {
      return true;
    }
    child = /** @type {AbstractType<any>} */
    child.parent._item;
  }
  return false;
};
var RelativePosition = class {
  /**
   * @param {ID|null} type
   * @param {string|null} tname
   * @param {ID|null} item
   * @param {number} assoc
   */
  constructor(type, tname, item, assoc = 0) {
    this.type = type;
    this.tname = tname;
    this.item = item;
    this.assoc = assoc;
  }
};
var relativePositionToJSON = (rpos) => {
  const json = {};
  if (rpos.type) {
    json.type = rpos.type;
  }
  if (rpos.tname) {
    json.tname = rpos.tname;
  }
  if (rpos.item) {
    json.item = rpos.item;
  }
  if (rpos.assoc != null) {
    json.assoc = rpos.assoc;
  }
  return json;
};
var createRelativePositionFromJSON = (json) => new RelativePosition(json.type == null ? null : createID(json.type.client, json.type.clock), json.tname ?? null, json.item == null ? null : createID(json.item.client, json.item.clock), json.assoc == null ? 0 : json.assoc);
var AbsolutePosition = class {
  /**
   * @param {AbstractType<any>} type
   * @param {number} index
   * @param {number} [assoc]
   */
  constructor(type, index, assoc = 0) {
    this.type = type;
    this.index = index;
    this.assoc = assoc;
  }
};
var createAbsolutePosition = (type, index, assoc = 0) => new AbsolutePosition(type, index, assoc);
var createRelativePosition = (type, item, assoc) => {
  let typeid = null;
  let tname = null;
  if (type._item === null) {
    tname = findRootTypeKey(type);
  } else {
    typeid = createID(type._item.id.client, type._item.id.clock);
  }
  return new RelativePosition(typeid, tname, item, assoc);
};
var createRelativePositionFromTypeIndex = (type, index, assoc = 0) => {
  let t = type._start;
  if (assoc < 0) {
    if (index === 0) {
      return createRelativePosition(type, null, assoc);
    }
    index--;
  }
  while (t !== null) {
    if (!t.deleted && t.countable) {
      if (t.length > index) {
        return createRelativePosition(type, createID(t.id.client, t.id.clock + index), assoc);
      }
      index -= t.length;
    }
    if (t.right === null && assoc < 0) {
      return createRelativePosition(type, t.lastId, assoc);
    }
    t = t.right;
  }
  return createRelativePosition(type, null, assoc);
};
var writeRelativePosition = (encoder, rpos) => {
  const { type, tname, item, assoc } = rpos;
  if (item !== null) {
    writeVarUint(encoder, 0);
    writeID(encoder, item);
  } else if (tname !== null) {
    writeUint8(encoder, 1);
    writeVarString(encoder, tname);
  } else if (type !== null) {
    writeUint8(encoder, 2);
    writeID(encoder, type);
  } else {
    throw unexpectedCase();
  }
  writeVarInt(encoder, assoc);
  return encoder;
};
var encodeRelativePosition = (rpos) => {
  const encoder = createEncoder();
  writeRelativePosition(encoder, rpos);
  return toUint8Array(encoder);
};
var readRelativePosition = (decoder) => {
  let type = null;
  let tname = null;
  let itemID = null;
  switch (readVarUint(decoder)) {
    case 0:
      itemID = readID(decoder);
      break;
    case 1:
      tname = readVarString(decoder);
      break;
    case 2: {
      type = readID(decoder);
    }
  }
  const assoc = hasContent(decoder) ? readVarInt(decoder) : 0;
  return new RelativePosition(type, tname, itemID, assoc);
};
var decodeRelativePosition = (uint8Array) => readRelativePosition(createDecoder(uint8Array));
var getItemWithOffset = (store, id2) => {
  const item = getItem(store, id2);
  const diff3 = id2.clock - item.id.clock;
  return {
    item,
    diff: diff3
  };
};
var createAbsolutePositionFromRelativePosition = (rpos, doc2, followUndoneDeletions = true) => {
  const store = doc2.store;
  const rightID = rpos.item;
  const typeID = rpos.type;
  const tname = rpos.tname;
  const assoc = rpos.assoc;
  let type = null;
  let index = 0;
  if (rightID !== null) {
    if (getState(store, rightID.client) <= rightID.clock) {
      return null;
    }
    const res = followUndoneDeletions ? followRedone(store, rightID) : getItemWithOffset(store, rightID);
    const right = res.item;
    if (!(right instanceof Item)) {
      return null;
    }
    type = /** @type {AbstractType<any>} */
    right.parent;
    if (type._item === null || !type._item.deleted) {
      index = right.deleted || !right.countable ? 0 : res.diff + (assoc >= 0 ? 0 : 1);
      let n = right.left;
      while (n !== null) {
        if (!n.deleted && n.countable) {
          index += n.length;
        }
        n = n.left;
      }
    }
  } else {
    if (tname !== null) {
      type = doc2.get(tname);
    } else if (typeID !== null) {
      if (getState(store, typeID.client) <= typeID.clock) {
        return null;
      }
      const { item } = followUndoneDeletions ? followRedone(store, typeID) : { item: getItem(store, typeID) };
      if (item instanceof Item && item.content instanceof ContentType) {
        type = item.content.type;
      } else {
        return null;
      }
    } else {
      throw unexpectedCase();
    }
    if (assoc >= 0) {
      index = type._length;
    } else {
      index = 0;
    }
  }
  return createAbsolutePosition(type, index, rpos.assoc);
};
var compareRelativePositions = (a, b) => a === b || a !== null && b !== null && a.tname === b.tname && compareIDs(a.item, b.item) && compareIDs(a.type, b.type) && a.assoc === b.assoc;
var Snapshot = class {
  /**
   * @param {DeleteSet} ds
   * @param {Map<number,number>} sv state map
   */
  constructor(ds, sv) {
    this.ds = ds;
    this.sv = sv;
  }
};
var createSnapshot = (ds, sm) => new Snapshot(ds, sm);
var emptySnapshot = createSnapshot(createDeleteSet(), /* @__PURE__ */ new Map());
var isVisible = (item, snapshot) => snapshot === void 0 ? !item.deleted : snapshot.sv.has(item.id.client) && (snapshot.sv.get(item.id.client) || 0) > item.id.clock && !isDeleted(snapshot.ds, item.id);
var splitSnapshotAffectedStructs = (transaction, snapshot) => {
  const meta = setIfUndefined(transaction.meta, splitSnapshotAffectedStructs, create2);
  const store = transaction.doc.store;
  if (!meta.has(snapshot)) {
    snapshot.sv.forEach((clock, client) => {
      if (clock < getState(store, client)) {
        getItemCleanStart(transaction, createID(client, clock));
      }
    });
    iterateDeletedStructs(transaction, snapshot.ds, (_item) => {
    });
    meta.add(snapshot);
  }
};
var StructStore = class {
  constructor() {
    this.clients = /* @__PURE__ */ new Map();
    this.pendingStructs = null;
    this.pendingDs = null;
  }
};
var getStateVector = (store) => {
  const sm = /* @__PURE__ */ new Map();
  store.clients.forEach((structs, client) => {
    const struct = structs[structs.length - 1];
    sm.set(client, struct.id.clock + struct.length);
  });
  return sm;
};
var getState = (store, client) => {
  const structs = store.clients.get(client);
  if (structs === void 0) {
    return 0;
  }
  const lastStruct = structs[structs.length - 1];
  return lastStruct.id.clock + lastStruct.length;
};
var addStruct = (store, struct) => {
  let structs = store.clients.get(struct.id.client);
  if (structs === void 0) {
    structs = [];
    store.clients.set(struct.id.client, structs);
  } else {
    const lastStruct = structs[structs.length - 1];
    if (lastStruct.id.clock + lastStruct.length !== struct.id.clock) {
      throw unexpectedCase();
    }
  }
  structs.push(struct);
};
var findIndexSS = (structs, clock) => {
  let left = 0;
  let right = structs.length - 1;
  let mid = structs[right];
  let midclock = mid.id.clock;
  if (midclock === clock) {
    return right;
  }
  let midindex = floor(clock / (midclock + mid.length - 1) * right);
  while (left <= right) {
    mid = structs[midindex];
    midclock = mid.id.clock;
    if (midclock <= clock) {
      if (clock < midclock + mid.length) {
        return midindex;
      }
      left = midindex + 1;
    } else {
      right = midindex - 1;
    }
    midindex = floor((left + right) / 2);
  }
  throw unexpectedCase();
};
var find = (store, id2) => {
  const structs = store.clients.get(id2.client);
  return structs[findIndexSS(structs, id2.clock)];
};
var getItem = (
  /** @type {function(StructStore,ID):Item} */
  find
);
var findIndexCleanStart = (transaction, structs, clock) => {
  const index = findIndexSS(structs, clock);
  const struct = structs[index];
  if (struct.id.clock < clock && struct instanceof Item) {
    structs.splice(index + 1, 0, splitItem(transaction, struct, clock - struct.id.clock));
    return index + 1;
  }
  return index;
};
var getItemCleanStart = (transaction, id2) => {
  const structs = (
    /** @type {Array<Item>} */
    transaction.doc.store.clients.get(id2.client)
  );
  return structs[findIndexCleanStart(transaction, structs, id2.clock)];
};
var getItemCleanEnd = (transaction, store, id2) => {
  const structs = store.clients.get(id2.client);
  const index = findIndexSS(structs, id2.clock);
  const struct = structs[index];
  if (id2.clock !== struct.id.clock + struct.length - 1 && struct.constructor !== GC) {
    structs.splice(index + 1, 0, splitItem(transaction, struct, id2.clock - struct.id.clock + 1));
  }
  return struct;
};
var replaceStruct = (store, struct, newStruct) => {
  const structs = (
    /** @type {Array<GC|Item>} */
    store.clients.get(struct.id.client)
  );
  structs[findIndexSS(structs, struct.id.clock)] = newStruct;
};
var iterateStructs = (transaction, structs, clockStart, len, f) => {
  if (len === 0) {
    return;
  }
  const clockEnd = clockStart + len;
  let index = findIndexCleanStart(transaction, structs, clockStart);
  let struct;
  do {
    struct = structs[index++];
    if (clockEnd < struct.id.clock + struct.length) {
      findIndexCleanStart(transaction, structs, clockEnd);
    }
    f(struct);
  } while (index < structs.length && structs[index].id.clock < clockEnd);
};
var Transaction = class {
  /**
   * @param {Doc} doc
   * @param {any} origin
   * @param {boolean} local
   */
  constructor(doc2, origin, local) {
    this.doc = doc2;
    this.deleteSet = new DeleteSet();
    this.beforeState = getStateVector(doc2.store);
    this.afterState = /* @__PURE__ */ new Map();
    this.changed = /* @__PURE__ */ new Map();
    this.changedParentTypes = /* @__PURE__ */ new Map();
    this._mergeStructs = [];
    this.origin = origin;
    this.meta = /* @__PURE__ */ new Map();
    this.local = local;
    this.subdocsAdded = /* @__PURE__ */ new Set();
    this.subdocsRemoved = /* @__PURE__ */ new Set();
    this.subdocsLoaded = /* @__PURE__ */ new Set();
    this._needFormattingCleanup = false;
  }
};
var writeUpdateMessageFromTransaction = (encoder, transaction) => {
  if (transaction.deleteSet.clients.size === 0 && !any(transaction.afterState, (clock, client) => transaction.beforeState.get(client) !== clock)) {
    return false;
  }
  sortAndMergeDeleteSet(transaction.deleteSet);
  writeStructsFromTransaction(encoder, transaction);
  writeDeleteSet(encoder, transaction.deleteSet);
  return true;
};
var addChangedTypeToTransaction = (transaction, type, parentSub) => {
  const item = type._item;
  if (item === null || item.id.clock < (transaction.beforeState.get(item.id.client) || 0) && !item.deleted) {
    setIfUndefined(transaction.changed, type, create2).add(parentSub);
  }
};
var tryToMergeWithLefts = (structs, pos) => {
  let right = structs[pos];
  let left = structs[pos - 1];
  let i = pos;
  for (; i > 0; right = left, left = structs[--i - 1]) {
    if (left.deleted === right.deleted && left.constructor === right.constructor) {
      if (left.mergeWith(right)) {
        if (right instanceof Item && right.parentSub !== null && /** @type {AbstractType<any>} */
        right.parent._map.get(right.parentSub) === right) {
          right.parent._map.set(
            right.parentSub,
            /** @type {Item} */
            left
          );
        }
        continue;
      }
    }
    break;
  }
  const merged = pos - i;
  if (merged) {
    structs.splice(pos + 1 - merged, merged);
  }
  return merged;
};
var tryGcDeleteSet = (ds, store, gcFilter) => {
  for (const [client, deleteItems] of ds.clients.entries()) {
    const structs = (
      /** @type {Array<GC|Item>} */
      store.clients.get(client)
    );
    for (let di = deleteItems.length - 1; di >= 0; di--) {
      const deleteItem = deleteItems[di];
      const endDeleteItemClock = deleteItem.clock + deleteItem.len;
      for (let si = findIndexSS(structs, deleteItem.clock), struct = structs[si]; si < structs.length && struct.id.clock < endDeleteItemClock; struct = structs[++si]) {
        const struct2 = structs[si];
        if (deleteItem.clock + deleteItem.len <= struct2.id.clock) {
          break;
        }
        if (struct2 instanceof Item && struct2.deleted && !struct2.keep && gcFilter(struct2)) {
          struct2.gc(store, false);
        }
      }
    }
  }
};
var tryMergeDeleteSet = (ds, store) => {
  ds.clients.forEach((deleteItems, client) => {
    const structs = (
      /** @type {Array<GC|Item>} */
      store.clients.get(client)
    );
    for (let di = deleteItems.length - 1; di >= 0; di--) {
      const deleteItem = deleteItems[di];
      const mostRightIndexToCheck = min(structs.length - 1, 1 + findIndexSS(structs, deleteItem.clock + deleteItem.len - 1));
      for (let si = mostRightIndexToCheck, struct = structs[si]; si > 0 && struct.id.clock >= deleteItem.clock; struct = structs[si]) {
        si -= 1 + tryToMergeWithLefts(structs, si);
      }
    }
  });
};
var cleanupTransactions = (transactionCleanups, i) => {
  if (i < transactionCleanups.length) {
    const transaction = transactionCleanups[i];
    const doc2 = transaction.doc;
    const store = doc2.store;
    const ds = transaction.deleteSet;
    const mergeStructs = transaction._mergeStructs;
    try {
      sortAndMergeDeleteSet(ds);
      transaction.afterState = getStateVector(transaction.doc.store);
      doc2.emit("beforeObserverCalls", [transaction, doc2]);
      const fs = [];
      transaction.changed.forEach(
        (subs, itemtype) => fs.push(() => {
          if (itemtype._item === null || !itemtype._item.deleted) {
            itemtype._callObserver(transaction, subs);
          }
        })
      );
      fs.push(() => {
        transaction.changedParentTypes.forEach((events, type) => {
          if (type._dEH.l.length > 0 && (type._item === null || !type._item.deleted)) {
            fs.push(() => {
              events = events.filter(
                (event) => event.target._item === null || !event.target._item.deleted
              );
              events.forEach((event) => {
                event.currentTarget = type;
                event._path = null;
              });
              events.sort((event1, event2) => event1.path.length - event2.path.length);
              callEventHandlerListeners(type._dEH, events, transaction);
            });
          }
        });
        fs.push(() => doc2.emit("afterTransaction", [transaction, doc2]));
        fs.push(() => {
          if (transaction._needFormattingCleanup) {
            cleanupYTextAfterTransaction(transaction);
          }
        });
      });
      callAll(fs, []);
    } finally {
      if (doc2.gc) {
        tryGcDeleteSet(ds, store, doc2.gcFilter);
      }
      tryMergeDeleteSet(ds, store);
      transaction.afterState.forEach((clock, client) => {
        const beforeClock = transaction.beforeState.get(client) || 0;
        if (beforeClock !== clock) {
          const structs = (
            /** @type {Array<GC|Item>} */
            store.clients.get(client)
          );
          const firstChangePos = max(findIndexSS(structs, beforeClock), 1);
          for (let i2 = structs.length - 1; i2 >= firstChangePos; ) {
            i2 -= 1 + tryToMergeWithLefts(structs, i2);
          }
        }
      });
      for (let i2 = mergeStructs.length - 1; i2 >= 0; i2--) {
        const { client, clock } = mergeStructs[i2].id;
        const structs = (
          /** @type {Array<GC|Item>} */
          store.clients.get(client)
        );
        const replacedStructPos = findIndexSS(structs, clock);
        if (replacedStructPos + 1 < structs.length) {
          if (tryToMergeWithLefts(structs, replacedStructPos + 1) > 1) {
            continue;
          }
        }
        if (replacedStructPos > 0) {
          tryToMergeWithLefts(structs, replacedStructPos);
        }
      }
      if (!transaction.local && transaction.afterState.get(doc2.clientID) !== transaction.beforeState.get(doc2.clientID)) {
        print(ORANGE, BOLD, "[yjs] ", UNBOLD, RED, "Changed the client-id because another client seems to be using it.");
        doc2.clientID = generateNewClientId();
      }
      doc2.emit("afterTransactionCleanup", [transaction, doc2]);
      if (doc2._observers.has("update")) {
        const encoder = new UpdateEncoderV1();
        const hasContent2 = writeUpdateMessageFromTransaction(encoder, transaction);
        if (hasContent2) {
          doc2.emit("update", [encoder.toUint8Array(), transaction.origin, doc2, transaction]);
        }
      }
      if (doc2._observers.has("updateV2")) {
        const encoder = new UpdateEncoderV2();
        const hasContent2 = writeUpdateMessageFromTransaction(encoder, transaction);
        if (hasContent2) {
          doc2.emit("updateV2", [encoder.toUint8Array(), transaction.origin, doc2, transaction]);
        }
      }
      const { subdocsAdded, subdocsLoaded, subdocsRemoved } = transaction;
      if (subdocsAdded.size > 0 || subdocsRemoved.size > 0 || subdocsLoaded.size > 0) {
        subdocsAdded.forEach((subdoc) => {
          subdoc.clientID = doc2.clientID;
          if (subdoc.collectionid == null) {
            subdoc.collectionid = doc2.collectionid;
          }
          doc2.subdocs.add(subdoc);
        });
        subdocsRemoved.forEach((subdoc) => doc2.subdocs.delete(subdoc));
        doc2.emit("subdocs", [{ loaded: subdocsLoaded, added: subdocsAdded, removed: subdocsRemoved }, doc2, transaction]);
        subdocsRemoved.forEach((subdoc) => subdoc.destroy());
      }
      if (transactionCleanups.length <= i + 1) {
        doc2._transactionCleanups = [];
        doc2.emit("afterAllTransactions", [doc2, transactionCleanups]);
      } else {
        cleanupTransactions(transactionCleanups, i + 1);
      }
    }
  }
};
var transact = (doc2, f, origin = null, local = true) => {
  const transactionCleanups = doc2._transactionCleanups;
  let initialCall = false;
  let result = null;
  if (doc2._transaction === null) {
    initialCall = true;
    doc2._transaction = new Transaction(doc2, origin, local);
    transactionCleanups.push(doc2._transaction);
    if (transactionCleanups.length === 1) {
      doc2.emit("beforeAllTransactions", [doc2]);
    }
    doc2.emit("beforeTransaction", [doc2._transaction, doc2]);
  }
  try {
    result = f(doc2._transaction);
  } finally {
    if (initialCall) {
      const finishCleanup = doc2._transaction === transactionCleanups[0];
      doc2._transaction = null;
      if (finishCleanup) {
        cleanupTransactions(transactionCleanups, 0);
      }
    }
  }
  return result;
};
var StackItem = class {
  /**
   * @param {DeleteSet} deletions
   * @param {DeleteSet} insertions
   */
  constructor(deletions, insertions) {
    this.insertions = insertions;
    this.deletions = deletions;
    this.meta = /* @__PURE__ */ new Map();
  }
};
var clearUndoManagerStackItem = (tr, um, stackItem) => {
  iterateDeletedStructs(tr, stackItem.deletions, (item) => {
    if (item instanceof Item && um.scope.some((type) => type === tr.doc || isParentOf(
      /** @type {AbstractType<any>} */
      type,
      item
    ))) {
      keepItem(item, false);
    }
  });
};
var popStackItem = (undoManager, stack, eventType) => {
  let _tr = null;
  const doc2 = undoManager.doc;
  const scope = undoManager.scope;
  transact(doc2, (transaction) => {
    while (stack.length > 0 && undoManager.currStackItem === null) {
      const store = doc2.store;
      const stackItem = (
        /** @type {StackItem} */
        stack.pop()
      );
      const itemsToRedo = /* @__PURE__ */ new Set();
      const itemsToDelete = [];
      let performedChange = false;
      iterateDeletedStructs(transaction, stackItem.insertions, (struct) => {
        if (struct instanceof Item) {
          if (struct.redone !== null) {
            let { item, diff: diff3 } = followRedone(store, struct.id);
            if (diff3 > 0) {
              item = getItemCleanStart(transaction, createID(item.id.client, item.id.clock + diff3));
            }
            struct = item;
          }
          if (!struct.deleted && scope.some((type) => type === transaction.doc || isParentOf(
            /** @type {AbstractType<any>} */
            type,
            /** @type {Item} */
            struct
          ))) {
            itemsToDelete.push(struct);
          }
        }
      });
      iterateDeletedStructs(transaction, stackItem.deletions, (struct) => {
        if (struct instanceof Item && scope.some((type) => type === transaction.doc || isParentOf(
          /** @type {AbstractType<any>} */
          type,
          struct
        )) && // Never redo structs in stackItem.insertions because they were created and deleted in the same capture interval.
        !isDeleted(stackItem.insertions, struct.id)) {
          itemsToRedo.add(struct);
        }
      });
      itemsToRedo.forEach((struct) => {
        performedChange = redoItem(transaction, struct, itemsToRedo, stackItem.insertions, undoManager.ignoreRemoteMapChanges, undoManager) !== null || performedChange;
      });
      for (let i = itemsToDelete.length - 1; i >= 0; i--) {
        const item = itemsToDelete[i];
        if (undoManager.deleteFilter(item)) {
          item.delete(transaction);
          performedChange = true;
        }
      }
      undoManager.currStackItem = performedChange ? stackItem : null;
    }
    transaction.changed.forEach((subProps, type) => {
      if (subProps.has(null) && type._searchMarker) {
        type._searchMarker.length = 0;
      }
    });
    _tr = transaction;
  }, undoManager);
  const res = undoManager.currStackItem;
  if (res != null) {
    const changedParentTypes = _tr.changedParentTypes;
    undoManager.emit("stack-item-popped", [{ stackItem: res, type: eventType, changedParentTypes, origin: undoManager }, undoManager]);
    undoManager.currStackItem = null;
  }
  return res;
};
var UndoManager = class extends ObservableV2 {
  /**
   * @param {Doc|AbstractType<any>|Array<AbstractType<any>>} typeScope Limits the scope of the UndoManager. If this is set to a ydoc instance, all changes on that ydoc will be undone. If set to a specific type, only changes on that type or its children will be undone. Also accepts an array of types.
   * @param {UndoManagerOptions} options
   */
  constructor(typeScope, {
    captureTimeout = 500,
    captureTransaction = (_tr) => true,
    deleteFilter = () => true,
    trackedOrigins = /* @__PURE__ */ new Set([null]),
    ignoreRemoteMapChanges = false,
    doc: doc2 = (
      /** @type {Doc} */
      isArray(typeScope) ? typeScope[0].doc : typeScope instanceof Doc ? typeScope : typeScope.doc
    )
  } = {}) {
    super();
    this.scope = [];
    this.doc = doc2;
    this.addToScope(typeScope);
    this.deleteFilter = deleteFilter;
    trackedOrigins.add(this);
    this.trackedOrigins = trackedOrigins;
    this.captureTransaction = captureTransaction;
    this.undoStack = [];
    this.redoStack = [];
    this.undoing = false;
    this.redoing = false;
    this.currStackItem = null;
    this.lastChange = 0;
    this.ignoreRemoteMapChanges = ignoreRemoteMapChanges;
    this.captureTimeout = captureTimeout;
    this.afterTransactionHandler = (transaction) => {
      if (!this.captureTransaction(transaction) || !this.scope.some((type) => transaction.changedParentTypes.has(
        /** @type {AbstractType<any>} */
        type
      ) || type === this.doc) || !this.trackedOrigins.has(transaction.origin) && (!transaction.origin || !this.trackedOrigins.has(transaction.origin.constructor))) {
        return;
      }
      const undoing = this.undoing;
      const redoing = this.redoing;
      const stack = undoing ? this.redoStack : this.undoStack;
      if (undoing) {
        this.stopCapturing();
      } else if (!redoing) {
        this.clear(false, true);
      }
      const insertions = new DeleteSet();
      transaction.afterState.forEach((endClock, client) => {
        const startClock = transaction.beforeState.get(client) || 0;
        const len = endClock - startClock;
        if (len > 0) {
          addToDeleteSet(insertions, client, startClock, len);
        }
      });
      const now = getUnixTime();
      let didAdd = false;
      if (this.lastChange > 0 && now - this.lastChange < this.captureTimeout && stack.length > 0 && !undoing && !redoing) {
        const lastOp = stack[stack.length - 1];
        lastOp.deletions = mergeDeleteSets([lastOp.deletions, transaction.deleteSet]);
        lastOp.insertions = mergeDeleteSets([lastOp.insertions, insertions]);
      } else {
        stack.push(new StackItem(transaction.deleteSet, insertions));
        didAdd = true;
      }
      if (!undoing && !redoing) {
        this.lastChange = now;
      }
      iterateDeletedStructs(
        transaction,
        transaction.deleteSet,
        /** @param {Item|GC} item */
        (item) => {
          if (item instanceof Item && this.scope.some((type) => type === transaction.doc || isParentOf(
            /** @type {AbstractType<any>} */
            type,
            item
          ))) {
            keepItem(item, true);
          }
        }
      );
      const changeEvent = [{ stackItem: stack[stack.length - 1], origin: transaction.origin, type: undoing ? "redo" : "undo", changedParentTypes: transaction.changedParentTypes }, this];
      if (didAdd) {
        this.emit("stack-item-added", changeEvent);
      } else {
        this.emit("stack-item-updated", changeEvent);
      }
    };
    this.destroy = this.destroy.bind(this);
    this.doc.on("afterTransaction", this.afterTransactionHandler);
    this.doc.on("destroy", this.destroy);
  }
  /**
   * Extend the scope.
   *
   * @param {Array<AbstractType<any> | Doc> | AbstractType<any> | Doc} ytypes
   */
  addToScope(ytypes) {
    const tmpSet = new Set(this.scope);
    ytypes = isArray(ytypes) ? ytypes : [ytypes];
    ytypes.forEach((ytype) => {
      if (!tmpSet.has(ytype)) {
        tmpSet.add(ytype);
        if (ytype instanceof AbstractType ? ytype.doc !== this.doc : ytype !== this.doc)
          warn("[yjs#509] Not same Y.Doc");
        this.scope.push(ytype);
      }
    });
  }
  /**
   * @param {any} origin
   */
  addTrackedOrigin(origin) {
    this.trackedOrigins.add(origin);
  }
  /**
   * @param {any} origin
   */
  removeTrackedOrigin(origin) {
    this.trackedOrigins.delete(origin);
  }
  clear(clearUndoStack = true, clearRedoStack = true) {
    if (clearUndoStack && this.canUndo() || clearRedoStack && this.canRedo()) {
      this.doc.transact((tr) => {
        if (clearUndoStack) {
          this.undoStack.forEach((item) => clearUndoManagerStackItem(tr, this, item));
          this.undoStack = [];
        }
        if (clearRedoStack) {
          this.redoStack.forEach((item) => clearUndoManagerStackItem(tr, this, item));
          this.redoStack = [];
        }
        this.emit("stack-cleared", [{ undoStackCleared: clearUndoStack, redoStackCleared: clearRedoStack }]);
      });
    }
  }
  /**
   * UndoManager merges Undo-StackItem if they are created within time-gap
   * smaller than `options.captureTimeout`. Call `um.stopCapturing()` so that the next
   * StackItem won't be merged.
   *
   *
   * @example
   *     // without stopCapturing
   *     ytext.insert(0, 'a')
   *     ytext.insert(1, 'b')
   *     um.undo()
   *     ytext.toString() // => '' (note that 'ab' was removed)
   *     // with stopCapturing
   *     ytext.insert(0, 'a')
   *     um.stopCapturing()
   *     ytext.insert(0, 'b')
   *     um.undo()
   *     ytext.toString() // => 'a' (note that only 'b' was removed)
   *
   */
  stopCapturing() {
    this.lastChange = 0;
  }
  /**
   * Undo last changes on type.
   *
   * @return {StackItem?} Returns StackItem if a change was applied
   */
  undo() {
    this.undoing = true;
    let res;
    try {
      res = popStackItem(this, this.undoStack, "undo");
    } finally {
      this.undoing = false;
    }
    return res;
  }
  /**
   * Redo last undo operation.
   *
   * @return {StackItem?} Returns StackItem if a change was applied
   */
  redo() {
    this.redoing = true;
    let res;
    try {
      res = popStackItem(this, this.redoStack, "redo");
    } finally {
      this.redoing = false;
    }
    return res;
  }
  /**
   * Are undo steps available?
   *
   * @return {boolean} `true` if undo is possible
   */
  canUndo() {
    return this.undoStack.length > 0;
  }
  /**
   * Are redo steps available?
   *
   * @return {boolean} `true` if redo is possible
   */
  canRedo() {
    return this.redoStack.length > 0;
  }
  destroy() {
    this.trackedOrigins.delete(this);
    this.doc.off("afterTransaction", this.afterTransactionHandler);
    this.doc.off("destroy", this.destroy);
    super.destroy();
  }
};
function* lazyStructReaderGenerator(decoder) {
  const numOfStateUpdates = readVarUint(decoder.restDecoder);
  for (let i = 0; i < numOfStateUpdates; i++) {
    const numberOfStructs = readVarUint(decoder.restDecoder);
    const client = decoder.readClient();
    let clock = readVarUint(decoder.restDecoder);
    for (let i2 = 0; i2 < numberOfStructs; i2++) {
      const info = decoder.readInfo();
      if (info === 10) {
        const len = readVarUint(decoder.restDecoder);
        yield new Skip(createID(client, clock), len);
        clock += len;
      } else if ((BITS5 & info) !== 0) {
        const cantCopyParentInfo = (info & (BIT7 | BIT8)) === 0;
        const struct = new Item(
          createID(client, clock),
          null,
          // left
          (info & BIT8) === BIT8 ? decoder.readLeftID() : null,
          // origin
          null,
          // right
          (info & BIT7) === BIT7 ? decoder.readRightID() : null,
          // right origin
          // @ts-ignore Force writing a string here.
          cantCopyParentInfo ? decoder.readParentInfo() ? decoder.readString() : decoder.readLeftID() : null,
          // parent
          cantCopyParentInfo && (info & BIT6) === BIT6 ? decoder.readString() : null,
          // parentSub
          readItemContent(decoder, info)
          // item content
        );
        yield struct;
        clock += struct.length;
      } else {
        const len = decoder.readLen();
        yield new GC(createID(client, clock), len);
        clock += len;
      }
    }
  }
}
var LazyStructReader = class {
  /**
   * @param {UpdateDecoderV1 | UpdateDecoderV2} decoder
   * @param {boolean} filterSkips
   */
  constructor(decoder, filterSkips) {
    this.gen = lazyStructReaderGenerator(decoder);
    this.curr = null;
    this.done = false;
    this.filterSkips = filterSkips;
    this.next();
  }
  /**
   * @return {Item | GC | Skip |null}
   */
  next() {
    do {
      this.curr = this.gen.next().value || null;
    } while (this.filterSkips && this.curr !== null && this.curr.constructor === Skip);
    return this.curr;
  }
};
var LazyStructWriter = class {
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   */
  constructor(encoder) {
    this.currClient = 0;
    this.startClock = 0;
    this.written = 0;
    this.encoder = encoder;
    this.clientStructs = [];
  }
};
var mergeUpdates = (updates) => mergeUpdatesV2(updates, UpdateDecoderV1, UpdateEncoderV1);
var sliceStruct = (left, diff3) => {
  if (left.constructor === GC) {
    const { client, clock } = left.id;
    return new GC(createID(client, clock + diff3), left.length - diff3);
  } else if (left.constructor === Skip) {
    const { client, clock } = left.id;
    return new Skip(createID(client, clock + diff3), left.length - diff3);
  } else {
    const leftItem = (
      /** @type {Item} */
      left
    );
    const { client, clock } = leftItem.id;
    return new Item(
      createID(client, clock + diff3),
      null,
      createID(client, clock + diff3 - 1),
      null,
      leftItem.rightOrigin,
      leftItem.parent,
      leftItem.parentSub,
      leftItem.content.splice(diff3)
    );
  }
};
var mergeUpdatesV2 = (updates, YDecoder = UpdateDecoderV2, YEncoder = UpdateEncoderV2) => {
  if (updates.length === 1) {
    return updates[0];
  }
  const updateDecoders = updates.map((update) => new YDecoder(createDecoder(update)));
  let lazyStructDecoders = updateDecoders.map((decoder) => new LazyStructReader(decoder, true));
  let currWrite = null;
  const updateEncoder = new YEncoder();
  const lazyStructEncoder = new LazyStructWriter(updateEncoder);
  while (true) {
    lazyStructDecoders = lazyStructDecoders.filter((dec) => dec.curr !== null);
    lazyStructDecoders.sort(
      /** @type {function(any,any):number} */
      (dec1, dec2) => {
        if (dec1.curr.id.client === dec2.curr.id.client) {
          const clockDiff = dec1.curr.id.clock - dec2.curr.id.clock;
          if (clockDiff === 0) {
            return dec1.curr.constructor === dec2.curr.constructor ? 0 : dec1.curr.constructor === Skip ? 1 : -1;
          } else {
            return clockDiff;
          }
        } else {
          return dec2.curr.id.client - dec1.curr.id.client;
        }
      }
    );
    if (lazyStructDecoders.length === 0) {
      break;
    }
    const currDecoder = lazyStructDecoders[0];
    const firstClient = (
      /** @type {Item | GC} */
      currDecoder.curr.id.client
    );
    if (currWrite !== null) {
      let curr = (
        /** @type {Item | GC | null} */
        currDecoder.curr
      );
      let iterated = false;
      while (curr !== null && curr.id.clock + curr.length <= currWrite.struct.id.clock + currWrite.struct.length && curr.id.client >= currWrite.struct.id.client) {
        curr = currDecoder.next();
        iterated = true;
      }
      if (curr === null || // current decoder is empty
      curr.id.client !== firstClient || // check whether there is another decoder that has has updates from `firstClient`
      iterated && curr.id.clock > currWrite.struct.id.clock + currWrite.struct.length) {
        continue;
      }
      if (firstClient !== currWrite.struct.id.client) {
        writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
        currWrite = { struct: curr, offset: 0 };
        currDecoder.next();
      } else {
        if (currWrite.struct.id.clock + currWrite.struct.length < curr.id.clock) {
          if (currWrite.struct.constructor === Skip) {
            currWrite.struct.length = curr.id.clock + curr.length - currWrite.struct.id.clock;
          } else {
            writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
            const diff3 = curr.id.clock - currWrite.struct.id.clock - currWrite.struct.length;
            const struct = new Skip(createID(firstClient, currWrite.struct.id.clock + currWrite.struct.length), diff3);
            currWrite = { struct, offset: 0 };
          }
        } else {
          const diff3 = currWrite.struct.id.clock + currWrite.struct.length - curr.id.clock;
          if (diff3 > 0) {
            if (currWrite.struct.constructor === Skip) {
              currWrite.struct.length -= diff3;
            } else {
              curr = sliceStruct(curr, diff3);
            }
          }
          if (!currWrite.struct.mergeWith(
            /** @type {any} */
            curr
          )) {
            writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
            currWrite = { struct: curr, offset: 0 };
            currDecoder.next();
          }
        }
      }
    } else {
      currWrite = { struct: (
        /** @type {Item | GC} */
        currDecoder.curr
      ), offset: 0 };
      currDecoder.next();
    }
    for (let next = currDecoder.curr; next !== null && next.id.client === firstClient && next.id.clock === currWrite.struct.id.clock + currWrite.struct.length && next.constructor !== Skip; next = currDecoder.next()) {
      writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
      currWrite = { struct: next, offset: 0 };
    }
  }
  if (currWrite !== null) {
    writeStructToLazyStructWriter(lazyStructEncoder, currWrite.struct, currWrite.offset);
    currWrite = null;
  }
  finishLazyStructWriting(lazyStructEncoder);
  const dss = updateDecoders.map((decoder) => readDeleteSet(decoder));
  const ds = mergeDeleteSets(dss);
  writeDeleteSet(updateEncoder, ds);
  return updateEncoder.toUint8Array();
};
var diffUpdateV2 = (update, sv, YDecoder = UpdateDecoderV2, YEncoder = UpdateEncoderV2) => {
  const state = decodeStateVector(sv);
  const encoder = new YEncoder();
  const lazyStructWriter = new LazyStructWriter(encoder);
  const decoder = new YDecoder(createDecoder(update));
  const reader = new LazyStructReader(decoder, false);
  while (reader.curr) {
    const curr = reader.curr;
    const currClient = curr.id.client;
    const svClock = state.get(currClient) || 0;
    if (reader.curr.constructor === Skip) {
      reader.next();
      continue;
    }
    if (curr.id.clock + curr.length > svClock) {
      writeStructToLazyStructWriter(lazyStructWriter, curr, max(svClock - curr.id.clock, 0));
      reader.next();
      while (reader.curr && reader.curr.id.client === currClient) {
        writeStructToLazyStructWriter(lazyStructWriter, reader.curr, 0);
        reader.next();
      }
    } else {
      while (reader.curr && reader.curr.id.client === currClient && reader.curr.id.clock + reader.curr.length <= svClock) {
        reader.next();
      }
    }
  }
  finishLazyStructWriting(lazyStructWriter);
  const ds = readDeleteSet(decoder);
  writeDeleteSet(encoder, ds);
  return encoder.toUint8Array();
};
var flushLazyStructWriter = (lazyWriter) => {
  if (lazyWriter.written > 0) {
    lazyWriter.clientStructs.push({ written: lazyWriter.written, restEncoder: toUint8Array(lazyWriter.encoder.restEncoder) });
    lazyWriter.encoder.restEncoder = createEncoder();
    lazyWriter.written = 0;
  }
};
var writeStructToLazyStructWriter = (lazyWriter, struct, offset) => {
  if (lazyWriter.written > 0 && lazyWriter.currClient !== struct.id.client) {
    flushLazyStructWriter(lazyWriter);
  }
  if (lazyWriter.written === 0) {
    lazyWriter.currClient = struct.id.client;
    lazyWriter.encoder.writeClient(struct.id.client);
    writeVarUint(lazyWriter.encoder.restEncoder, struct.id.clock + offset);
  }
  struct.write(lazyWriter.encoder, offset);
  lazyWriter.written++;
};
var finishLazyStructWriting = (lazyWriter) => {
  flushLazyStructWriter(lazyWriter);
  const restEncoder = lazyWriter.encoder.restEncoder;
  writeVarUint(restEncoder, lazyWriter.clientStructs.length);
  for (let i = 0; i < lazyWriter.clientStructs.length; i++) {
    const partStructs = lazyWriter.clientStructs[i];
    writeVarUint(restEncoder, partStructs.written);
    writeUint8Array(restEncoder, partStructs.restEncoder);
  }
};
var convertUpdateFormat = (update, blockTransformer, YDecoder, YEncoder) => {
  const updateDecoder = new YDecoder(createDecoder(update));
  const lazyDecoder = new LazyStructReader(updateDecoder, false);
  const updateEncoder = new YEncoder();
  const lazyWriter = new LazyStructWriter(updateEncoder);
  for (let curr = lazyDecoder.curr; curr !== null; curr = lazyDecoder.next()) {
    writeStructToLazyStructWriter(lazyWriter, blockTransformer(curr), 0);
  }
  finishLazyStructWriting(lazyWriter);
  const ds = readDeleteSet(updateDecoder);
  writeDeleteSet(updateEncoder, ds);
  return updateEncoder.toUint8Array();
};
var convertUpdateFormatV2ToV1 = (update) => convertUpdateFormat(update, id, UpdateDecoderV2, UpdateEncoderV1);
var errorComputeChanges = "You must not compute changes after the event-handler fired.";
var YEvent = class {
  /**
   * @param {T} target The changed type.
   * @param {Transaction} transaction
   */
  constructor(target, transaction) {
    this.target = target;
    this.currentTarget = target;
    this.transaction = transaction;
    this._changes = null;
    this._keys = null;
    this._delta = null;
    this._path = null;
  }
  /**
   * Computes the path from `y` to the changed type.
   *
   * @todo v14 should standardize on path: Array<{parent, index}> because that is easier to work with.
   *
   * The following property holds:
   * @example
   *   let type = y
   *   event.path.forEach(dir => {
   *     type = type.get(dir)
   *   })
   *   type === event.target // => true
   */
  get path() {
    return this._path || (this._path = getPathTo(this.currentTarget, this.target));
  }
  /**
   * Check if a struct is deleted by this event.
   *
   * In contrast to change.deleted, this method also returns true if the struct was added and then deleted.
   *
   * @param {AbstractStruct} struct
   * @return {boolean}
   */
  deletes(struct) {
    return isDeleted(this.transaction.deleteSet, struct.id);
  }
  /**
   * @type {Map<string, { action: 'add' | 'update' | 'delete', oldValue: any }>}
   */
  get keys() {
    if (this._keys === null) {
      if (this.transaction.doc._transactionCleanups.length === 0) {
        throw create3(errorComputeChanges);
      }
      const keys2 = /* @__PURE__ */ new Map();
      const target = this.target;
      const changed = (
        /** @type Set<string|null> */
        this.transaction.changed.get(target)
      );
      changed.forEach((key) => {
        if (key !== null) {
          const item = (
            /** @type {Item} */
            target._map.get(key)
          );
          let action;
          let oldValue;
          if (this.adds(item)) {
            let prev = item.left;
            while (prev !== null && this.adds(prev)) {
              prev = prev.left;
            }
            if (this.deletes(item)) {
              if (prev !== null && this.deletes(prev)) {
                action = "delete";
                oldValue = last(prev.content.getContent());
              } else {
                return;
              }
            } else {
              if (prev !== null && this.deletes(prev)) {
                action = "update";
                oldValue = last(prev.content.getContent());
              } else {
                action = "add";
                oldValue = void 0;
              }
            }
          } else {
            if (this.deletes(item)) {
              action = "delete";
              oldValue = last(
                /** @type {Item} */
                item.content.getContent()
              );
            } else {
              return;
            }
          }
          keys2.set(key, { action, oldValue });
        }
      });
      this._keys = keys2;
    }
    return this._keys;
  }
  /**
   * This is a computed property. Note that this can only be safely computed during the
   * event call. Computing this property after other changes happened might result in
   * unexpected behavior (incorrect computation of deltas). A safe way to collect changes
   * is to store the `changes` or the `delta` object. Avoid storing the `transaction` object.
   *
   * @type {Array<{insert?: string | Array<any> | object | AbstractType<any>, retain?: number, delete?: number, attributes?: Object<string, any>}>}
   */
  get delta() {
    return this.changes.delta;
  }
  /**
   * Check if a struct is added by this event.
   *
   * In contrast to change.deleted, this method also returns true if the struct was added and then deleted.
   *
   * @param {AbstractStruct} struct
   * @return {boolean}
   */
  adds(struct) {
    return struct.id.clock >= (this.transaction.beforeState.get(struct.id.client) || 0);
  }
  /**
   * This is a computed property. Note that this can only be safely computed during the
   * event call. Computing this property after other changes happened might result in
   * unexpected behavior (incorrect computation of deltas). A safe way to collect changes
   * is to store the `changes` or the `delta` object. Avoid storing the `transaction` object.
   *
   * @type {{added:Set<Item>,deleted:Set<Item>,keys:Map<string,{action:'add'|'update'|'delete',oldValue:any}>,delta:Array<{insert?:Array<any>|string, delete?:number, retain?:number}>}}
   */
  get changes() {
    let changes = this._changes;
    if (changes === null) {
      if (this.transaction.doc._transactionCleanups.length === 0) {
        throw create3(errorComputeChanges);
      }
      const target = this.target;
      const added = create2();
      const deleted = create2();
      const delta = [];
      changes = {
        added,
        deleted,
        delta,
        keys: this.keys
      };
      const changed = (
        /** @type Set<string|null> */
        this.transaction.changed.get(target)
      );
      if (changed.has(null)) {
        let lastOp = null;
        const packOp = () => {
          if (lastOp) {
            delta.push(lastOp);
          }
        };
        for (let item = target._start; item !== null; item = item.right) {
          if (item.deleted) {
            if (this.deletes(item) && !this.adds(item)) {
              if (lastOp === null || lastOp.delete === void 0) {
                packOp();
                lastOp = { delete: 0 };
              }
              lastOp.delete += item.length;
              deleted.add(item);
            }
          } else {
            if (this.adds(item)) {
              if (lastOp === null || lastOp.insert === void 0) {
                packOp();
                lastOp = { insert: [] };
              }
              lastOp.insert = lastOp.insert.concat(item.content.getContent());
              added.add(item);
            } else {
              if (lastOp === null || lastOp.retain === void 0) {
                packOp();
                lastOp = { retain: 0 };
              }
              lastOp.retain += item.length;
            }
          }
        }
        if (lastOp !== null && lastOp.retain === void 0) {
          packOp();
        }
      }
      this._changes = changes;
    }
    return (
      /** @type {any} */
      changes
    );
  }
};
var getPathTo = (parent, child) => {
  const path = [];
  while (child._item !== null && child !== parent) {
    if (child._item.parentSub !== null) {
      path.unshift(child._item.parentSub);
    } else {
      let i = 0;
      let c = (
        /** @type {AbstractType<any>} */
        child._item.parent._start
      );
      while (c !== child._item && c !== null) {
        if (!c.deleted && c.countable) {
          i += c.length;
        }
        c = c.right;
      }
      path.unshift(i);
    }
    child = /** @type {AbstractType<any>} */
    child._item.parent;
  }
  return path;
};
var warnPrematureAccess = () => {
  warn("Invalid access: Add Yjs type to a document before reading data.");
};
var maxSearchMarker = 80;
var globalSearchMarkerTimestamp = 0;
var ArraySearchMarker = class {
  /**
   * @param {Item} p
   * @param {number} index
   */
  constructor(p, index) {
    p.marker = true;
    this.p = p;
    this.index = index;
    this.timestamp = globalSearchMarkerTimestamp++;
  }
};
var refreshMarkerTimestamp = (marker) => {
  marker.timestamp = globalSearchMarkerTimestamp++;
};
var overwriteMarker = (marker, p, index) => {
  marker.p.marker = false;
  marker.p = p;
  p.marker = true;
  marker.index = index;
  marker.timestamp = globalSearchMarkerTimestamp++;
};
var markPosition = (searchMarker, p, index) => {
  if (searchMarker.length >= maxSearchMarker) {
    const marker = searchMarker.reduce((a, b) => a.timestamp < b.timestamp ? a : b);
    overwriteMarker(marker, p, index);
    return marker;
  } else {
    const pm = new ArraySearchMarker(p, index);
    searchMarker.push(pm);
    return pm;
  }
};
var findMarker = (yarray, index) => {
  if (yarray._start === null || index === 0 || yarray._searchMarker === null) {
    return null;
  }
  const marker = yarray._searchMarker.length === 0 ? null : yarray._searchMarker.reduce((a, b) => abs(index - a.index) < abs(index - b.index) ? a : b);
  let p = yarray._start;
  let pindex = 0;
  if (marker !== null) {
    p = marker.p;
    pindex = marker.index;
    refreshMarkerTimestamp(marker);
  }
  while (p.right !== null && pindex < index) {
    if (!p.deleted && p.countable) {
      if (index < pindex + p.length) {
        break;
      }
      pindex += p.length;
    }
    p = p.right;
  }
  while (p.left !== null && pindex > index) {
    p = p.left;
    if (!p.deleted && p.countable) {
      pindex -= p.length;
    }
  }
  while (p.left !== null && p.left.id.client === p.id.client && p.left.id.clock + p.left.length === p.id.clock) {
    p = p.left;
    if (!p.deleted && p.countable) {
      pindex -= p.length;
    }
  }
  if (marker !== null && abs(marker.index - pindex) < /** @type {YText|YArray<any>} */
  p.parent.length / maxSearchMarker) {
    overwriteMarker(marker, p, pindex);
    return marker;
  } else {
    return markPosition(yarray._searchMarker, p, pindex);
  }
};
var updateMarkerChanges = (searchMarker, index, len) => {
  for (let i = searchMarker.length - 1; i >= 0; i--) {
    const m = searchMarker[i];
    if (len > 0) {
      let p = m.p;
      p.marker = false;
      while (p && (p.deleted || !p.countable)) {
        p = p.left;
        if (p && !p.deleted && p.countable) {
          m.index -= p.length;
        }
      }
      if (p === null || p.marker === true) {
        searchMarker.splice(i, 1);
        continue;
      }
      m.p = p;
      p.marker = true;
    }
    if (index < m.index || len > 0 && index === m.index) {
      m.index = max(index, m.index + len);
    }
  }
};
var callTypeObservers = (type, transaction, event) => {
  const changedType = type;
  const changedParentTypes = transaction.changedParentTypes;
  while (true) {
    setIfUndefined(changedParentTypes, type, () => []).push(event);
    if (type._item === null) {
      break;
    }
    type = /** @type {AbstractType<any>} */
    type._item.parent;
  }
  callEventHandlerListeners(changedType._eH, event, transaction);
};
var AbstractType = class {
  constructor() {
    this._item = null;
    this._map = /* @__PURE__ */ new Map();
    this._start = null;
    this.doc = null;
    this._length = 0;
    this._eH = createEventHandler();
    this._dEH = createEventHandler();
    this._searchMarker = null;
  }
  /**
   * @return {AbstractType<any>|null}
   */
  get parent() {
    return this._item ? (
      /** @type {AbstractType<any>} */
      this._item.parent
    ) : null;
  }
  /**
   * Integrate this type into the Yjs instance.
   *
   * * Save this struct in the os
   * * This type is sent to other client
   * * Observer functions are fired
   *
   * @param {Doc} y The Yjs instance
   * @param {Item|null} item
   */
  _integrate(y, item) {
    this.doc = y;
    this._item = item;
  }
  /**
   * @return {AbstractType<EventType>}
   */
  _copy() {
    throw methodUnimplemented();
  }
  /**
   * Makes a copy of this data type that can be included somewhere else.
   *
   * Note that the content is only readable _after_ it has been included somewhere in the Ydoc.
   *
   * @return {AbstractType<EventType>}
   */
  clone() {
    throw methodUnimplemented();
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} _encoder
   */
  _write(_encoder) {
  }
  /**
   * The first non-deleted item
   */
  get _first() {
    let n = this._start;
    while (n !== null && n.deleted) {
      n = n.right;
    }
    return n;
  }
  /**
   * Creates YEvent and calls all type observers.
   * Must be implemented by each type.
   *
   * @param {Transaction} transaction
   * @param {Set<null|string>} _parentSubs Keys changed on this type. `null` if list was modified.
   */
  _callObserver(transaction, _parentSubs) {
    if (!transaction.local && this._searchMarker) {
      this._searchMarker.length = 0;
    }
  }
  /**
   * Observe all events that are created on this type.
   *
   * @param {function(EventType, Transaction):void} f Observer function
   */
  observe(f) {
    addEventHandlerListener(this._eH, f);
  }
  /**
   * Observe all events that are created by this type and its children.
   *
   * @param {function(Array<YEvent<any>>,Transaction):void} f Observer function
   */
  observeDeep(f) {
    addEventHandlerListener(this._dEH, f);
  }
  /**
   * Unregister an observer function.
   *
   * @param {function(EventType,Transaction):void} f Observer function
   */
  unobserve(f) {
    removeEventHandlerListener(this._eH, f);
  }
  /**
   * Unregister an observer function.
   *
   * @param {function(Array<YEvent<any>>,Transaction):void} f Observer function
   */
  unobserveDeep(f) {
    removeEventHandlerListener(this._dEH, f);
  }
  /**
   * @abstract
   * @return {any}
   */
  toJSON() {
  }
};
var typeListSlice = (type, start, end) => {
  type.doc ?? warnPrematureAccess();
  if (start < 0) {
    start = type._length + start;
  }
  if (end < 0) {
    end = type._length + end;
  }
  let len = end - start;
  const cs = [];
  let n = type._start;
  while (n !== null && len > 0) {
    if (n.countable && !n.deleted) {
      const c = n.content.getContent();
      if (c.length <= start) {
        start -= c.length;
      } else {
        for (let i = start; i < c.length && len > 0; i++) {
          cs.push(c[i]);
          len--;
        }
        start = 0;
      }
    }
    n = n.right;
  }
  return cs;
};
var typeListToArray = (type) => {
  type.doc ?? warnPrematureAccess();
  const cs = [];
  let n = type._start;
  while (n !== null) {
    if (n.countable && !n.deleted) {
      const c = n.content.getContent();
      for (let i = 0; i < c.length; i++) {
        cs.push(c[i]);
      }
    }
    n = n.right;
  }
  return cs;
};
var typeListForEach = (type, f) => {
  let index = 0;
  let n = type._start;
  type.doc ?? warnPrematureAccess();
  while (n !== null) {
    if (n.countable && !n.deleted) {
      const c = n.content.getContent();
      for (let i = 0; i < c.length; i++) {
        f(c[i], index++, type);
      }
    }
    n = n.right;
  }
};
var typeListMap = (type, f) => {
  const result = [];
  typeListForEach(type, (c, i) => {
    result.push(f(c, i, type));
  });
  return result;
};
var typeListCreateIterator = (type) => {
  let n = type._start;
  let currentContent = null;
  let currentContentIndex = 0;
  return {
    [Symbol.iterator]() {
      return this;
    },
    next: () => {
      if (currentContent === null) {
        while (n !== null && n.deleted) {
          n = n.right;
        }
        if (n === null) {
          return {
            done: true,
            value: void 0
          };
        }
        currentContent = n.content.getContent();
        currentContentIndex = 0;
        n = n.right;
      }
      const value = currentContent[currentContentIndex++];
      if (currentContent.length <= currentContentIndex) {
        currentContent = null;
      }
      return {
        done: false,
        value
      };
    }
  };
};
var typeListGet = (type, index) => {
  type.doc ?? warnPrematureAccess();
  const marker = findMarker(type, index);
  let n = type._start;
  if (marker !== null) {
    n = marker.p;
    index -= marker.index;
  }
  for (; n !== null; n = n.right) {
    if (!n.deleted && n.countable) {
      if (index < n.length) {
        return n.content.getContent()[index];
      }
      index -= n.length;
    }
  }
};
var typeListInsertGenericsAfter = (transaction, parent, referenceItem, content) => {
  let left = referenceItem;
  const doc2 = transaction.doc;
  const ownClientId = doc2.clientID;
  const store = doc2.store;
  const right = referenceItem === null ? parent._start : referenceItem.right;
  let jsonContent = [];
  const packJsonContent = () => {
    if (jsonContent.length > 0) {
      left = new Item(createID(ownClientId, getState(store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentAny(jsonContent));
      left.integrate(transaction, 0);
      jsonContent = [];
    }
  };
  content.forEach((c) => {
    if (c === null) {
      jsonContent.push(c);
    } else {
      switch (c.constructor) {
        case Number:
        case Object:
        case Boolean:
        case Array:
        case String:
          jsonContent.push(c);
          break;
        default:
          packJsonContent();
          switch (c.constructor) {
            case Uint8Array:
            case ArrayBuffer:
              left = new Item(createID(ownClientId, getState(store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentBinary(new Uint8Array(
                /** @type {Uint8Array} */
                c
              )));
              left.integrate(transaction, 0);
              break;
            case Doc:
              left = new Item(createID(ownClientId, getState(store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentDoc(
                /** @type {Doc} */
                c
              ));
              left.integrate(transaction, 0);
              break;
            default:
              if (c instanceof AbstractType) {
                left = new Item(createID(ownClientId, getState(store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentType(c));
                left.integrate(transaction, 0);
              } else {
                throw new Error("Unexpected content type in insert operation");
              }
          }
      }
    }
  });
  packJsonContent();
};
var lengthExceeded = () => create3("Length exceeded!");
var typeListInsertGenerics = (transaction, parent, index, content) => {
  if (index > parent._length) {
    throw lengthExceeded();
  }
  if (index === 0) {
    if (parent._searchMarker) {
      updateMarkerChanges(parent._searchMarker, index, content.length);
    }
    return typeListInsertGenericsAfter(transaction, parent, null, content);
  }
  const startIndex = index;
  const marker = findMarker(parent, index);
  let n = parent._start;
  if (marker !== null) {
    n = marker.p;
    index -= marker.index;
    if (index === 0) {
      n = n.prev;
      index += n && n.countable && !n.deleted ? n.length : 0;
    }
  }
  for (; n !== null; n = n.right) {
    if (!n.deleted && n.countable) {
      if (index <= n.length) {
        if (index < n.length) {
          getItemCleanStart(transaction, createID(n.id.client, n.id.clock + index));
        }
        break;
      }
      index -= n.length;
    }
  }
  if (parent._searchMarker) {
    updateMarkerChanges(parent._searchMarker, startIndex, content.length);
  }
  return typeListInsertGenericsAfter(transaction, parent, n, content);
};
var typeListPushGenerics = (transaction, parent, content) => {
  const marker = (parent._searchMarker || []).reduce((maxMarker, currMarker) => currMarker.index > maxMarker.index ? currMarker : maxMarker, { index: 0, p: parent._start });
  let n = marker.p;
  if (n) {
    while (n.right) {
      n = n.right;
    }
  }
  return typeListInsertGenericsAfter(transaction, parent, n, content);
};
var typeListDelete = (transaction, parent, index, length2) => {
  if (length2 === 0) {
    return;
  }
  const startIndex = index;
  const startLength = length2;
  const marker = findMarker(parent, index);
  let n = parent._start;
  if (marker !== null) {
    n = marker.p;
    index -= marker.index;
  }
  for (; n !== null && index > 0; n = n.right) {
    if (!n.deleted && n.countable) {
      if (index < n.length) {
        getItemCleanStart(transaction, createID(n.id.client, n.id.clock + index));
      }
      index -= n.length;
    }
  }
  while (length2 > 0 && n !== null) {
    if (!n.deleted) {
      if (length2 < n.length) {
        getItemCleanStart(transaction, createID(n.id.client, n.id.clock + length2));
      }
      n.delete(transaction);
      length2 -= n.length;
    }
    n = n.right;
  }
  if (length2 > 0) {
    throw lengthExceeded();
  }
  if (parent._searchMarker) {
    updateMarkerChanges(
      parent._searchMarker,
      startIndex,
      -startLength + length2
      /* in case we remove the above exception */
    );
  }
};
var typeMapDelete = (transaction, parent, key) => {
  const c = parent._map.get(key);
  if (c !== void 0) {
    c.delete(transaction);
  }
};
var typeMapSet = (transaction, parent, key, value) => {
  const left = parent._map.get(key) || null;
  const doc2 = transaction.doc;
  const ownClientId = doc2.clientID;
  let content;
  if (value == null) {
    content = new ContentAny([value]);
  } else {
    switch (value.constructor) {
      case Number:
      case Object:
      case Boolean:
      case Array:
      case String:
      case Date:
      case BigInt:
        content = new ContentAny([value]);
        break;
      case Uint8Array:
        content = new ContentBinary(
          /** @type {Uint8Array} */
          value
        );
        break;
      case Doc:
        content = new ContentDoc(
          /** @type {Doc} */
          value
        );
        break;
      default:
        if (value instanceof AbstractType) {
          content = new ContentType(value);
        } else {
          throw new Error("Unexpected content type");
        }
    }
  }
  new Item(createID(ownClientId, getState(doc2.store, ownClientId)), left, left && left.lastId, null, null, parent, key, content).integrate(transaction, 0);
};
var typeMapGet = (parent, key) => {
  parent.doc ?? warnPrematureAccess();
  const val = parent._map.get(key);
  return val !== void 0 && !val.deleted ? val.content.getContent()[val.length - 1] : void 0;
};
var typeMapGetAll = (parent) => {
  const res = {};
  parent.doc ?? warnPrematureAccess();
  parent._map.forEach((value, key) => {
    if (!value.deleted) {
      res[key] = value.content.getContent()[value.length - 1];
    }
  });
  return res;
};
var typeMapHas = (parent, key) => {
  parent.doc ?? warnPrematureAccess();
  const val = parent._map.get(key);
  return val !== void 0 && !val.deleted;
};
var typeMapGetAllSnapshot = (parent, snapshot) => {
  const res = {};
  parent._map.forEach((value, key) => {
    let v = value;
    while (v !== null && (!snapshot.sv.has(v.id.client) || v.id.clock >= (snapshot.sv.get(v.id.client) || 0))) {
      v = v.left;
    }
    if (v !== null && isVisible(v, snapshot)) {
      res[key] = v.content.getContent()[v.length - 1];
    }
  });
  return res;
};
var createMapIterator = (type) => {
  type.doc ?? warnPrematureAccess();
  return iteratorFilter(
    type._map.entries(),
    /** @param {any} entry */
    (entry) => !entry[1].deleted
  );
};
var YArrayEvent = class extends YEvent {
};
var YArray = class _YArray extends AbstractType {
  constructor() {
    super();
    this._prelimContent = [];
    this._searchMarker = [];
  }
  /**
   * Construct a new YArray containing the specified items.
   * @template {Object<string,any>|Array<any>|number|null|string|Uint8Array} T
   * @param {Array<T>} items
   * @return {YArray<T>}
   */
  static from(items) {
    const a = new _YArray();
    a.push(items);
    return a;
  }
  /**
   * Integrate this type into the Yjs instance.
   *
   * * Save this struct in the os
   * * This type is sent to other client
   * * Observer functions are fired
   *
   * @param {Doc} y The Yjs instance
   * @param {Item} item
   */
  _integrate(y, item) {
    super._integrate(y, item);
    this.insert(
      0,
      /** @type {Array<any>} */
      this._prelimContent
    );
    this._prelimContent = null;
  }
  /**
   * @return {YArray<T>}
   */
  _copy() {
    return new _YArray();
  }
  /**
   * Makes a copy of this data type that can be included somewhere else.
   *
   * Note that the content is only readable _after_ it has been included somewhere in the Ydoc.
   *
   * @return {YArray<T>}
   */
  clone() {
    const arr = new _YArray();
    arr.insert(0, this.toArray().map(
      (el) => el instanceof AbstractType ? (
        /** @type {typeof el} */
        el.clone()
      ) : el
    ));
    return arr;
  }
  get length() {
    this.doc ?? warnPrematureAccess();
    return this._length;
  }
  /**
   * Creates YArrayEvent and calls observers.
   *
   * @param {Transaction} transaction
   * @param {Set<null|string>} parentSubs Keys changed on this type. `null` if list was modified.
   */
  _callObserver(transaction, parentSubs) {
    super._callObserver(transaction, parentSubs);
    callTypeObservers(this, transaction, new YArrayEvent(this, transaction));
  }
  /**
   * Inserts new content at an index.
   *
   * Important: This function expects an array of content. Not just a content
   * object. The reason for this "weirdness" is that inserting several elements
   * is very efficient when it is done as a single operation.
   *
   * @example
   *  // Insert character 'a' at position 0
   *  yarray.insert(0, ['a'])
   *  // Insert numbers 1, 2 at position 1
   *  yarray.insert(1, [1, 2])
   *
   * @param {number} index The index to insert content at.
   * @param {Array<T>} content The array of content
   */
  insert(index, content) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeListInsertGenerics(
          transaction,
          this,
          index,
          /** @type {any} */
          content
        );
      });
    } else {
      this._prelimContent.splice(index, 0, ...content);
    }
  }
  /**
   * Appends content to this YArray.
   *
   * @param {Array<T>} content Array of content to append.
   *
   * @todo Use the following implementation in all types.
   */
  push(content) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeListPushGenerics(
          transaction,
          this,
          /** @type {any} */
          content
        );
      });
    } else {
      this._prelimContent.push(...content);
    }
  }
  /**
   * Prepends content to this YArray.
   *
   * @param {Array<T>} content Array of content to prepend.
   */
  unshift(content) {
    this.insert(0, content);
  }
  /**
   * Deletes elements starting from an index.
   *
   * @param {number} index Index at which to start deleting elements
   * @param {number} length The number of elements to remove. Defaults to 1.
   */
  delete(index, length2 = 1) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeListDelete(transaction, this, index, length2);
      });
    } else {
      this._prelimContent.splice(index, length2);
    }
  }
  /**
   * Returns the i-th element from a YArray.
   *
   * @param {number} index The index of the element to return from the YArray
   * @return {T}
   */
  get(index) {
    return typeListGet(this, index);
  }
  /**
   * Transforms this YArray to a JavaScript Array.
   *
   * @return {Array<T>}
   */
  toArray() {
    return typeListToArray(this);
  }
  /**
   * Returns a portion of this YArray into a JavaScript Array selected
   * from start to end (end not included).
   *
   * @param {number} [start]
   * @param {number} [end]
   * @return {Array<T>}
   */
  slice(start = 0, end = this.length) {
    return typeListSlice(this, start, end);
  }
  /**
   * Transforms this Shared Type to a JSON object.
   *
   * @return {Array<any>}
   */
  toJSON() {
    return this.map((c) => c instanceof AbstractType ? c.toJSON() : c);
  }
  /**
   * Returns an Array with the result of calling a provided function on every
   * element of this YArray.
   *
   * @template M
   * @param {function(T,number,YArray<T>):M} f Function that produces an element of the new Array
   * @return {Array<M>} A new array with each element being the result of the
   *                 callback function
   */
  map(f) {
    return typeListMap(
      this,
      /** @type {any} */
      f
    );
  }
  /**
   * Executes a provided function once on every element of this YArray.
   *
   * @param {function(T,number,YArray<T>):void} f A function to execute on every element of this YArray.
   */
  forEach(f) {
    typeListForEach(this, f);
  }
  /**
   * @return {IterableIterator<T>}
   */
  [Symbol.iterator]() {
    return typeListCreateIterator(this);
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   */
  _write(encoder) {
    encoder.writeTypeRef(YArrayRefID);
  }
};
var readYArray = (_decoder) => new YArray();
var YMapEvent = class extends YEvent {
  /**
   * @param {YMap<T>} ymap The YArray that changed.
   * @param {Transaction} transaction
   * @param {Set<any>} subs The keys that changed.
   */
  constructor(ymap, transaction, subs) {
    super(ymap, transaction);
    this.keysChanged = subs;
  }
};
var YMap = class _YMap extends AbstractType {
  /**
   *
   * @param {Iterable<readonly [string, any]>=} entries - an optional iterable to initialize the YMap
   */
  constructor(entries) {
    super();
    this._prelimContent = null;
    if (entries === void 0) {
      this._prelimContent = /* @__PURE__ */ new Map();
    } else {
      this._prelimContent = new Map(entries);
    }
  }
  /**
   * Integrate this type into the Yjs instance.
   *
   * * Save this struct in the os
   * * This type is sent to other client
   * * Observer functions are fired
   *
   * @param {Doc} y The Yjs instance
   * @param {Item} item
   */
  _integrate(y, item) {
    super._integrate(y, item);
    this._prelimContent.forEach((value, key) => {
      this.set(key, value);
    });
    this._prelimContent = null;
  }
  /**
   * @return {YMap<MapType>}
   */
  _copy() {
    return new _YMap();
  }
  /**
   * Makes a copy of this data type that can be included somewhere else.
   *
   * Note that the content is only readable _after_ it has been included somewhere in the Ydoc.
   *
   * @return {YMap<MapType>}
   */
  clone() {
    const map2 = new _YMap();
    this.forEach((value, key) => {
      map2.set(key, value instanceof AbstractType ? (
        /** @type {typeof value} */
        value.clone()
      ) : value);
    });
    return map2;
  }
  /**
   * Creates YMapEvent and calls observers.
   *
   * @param {Transaction} transaction
   * @param {Set<null|string>} parentSubs Keys changed on this type. `null` if list was modified.
   */
  _callObserver(transaction, parentSubs) {
    callTypeObservers(this, transaction, new YMapEvent(this, transaction, parentSubs));
  }
  /**
   * Transforms this Shared Type to a JSON object.
   *
   * @return {Object<string,any>}
   */
  toJSON() {
    this.doc ?? warnPrematureAccess();
    const map2 = {};
    this._map.forEach((item, key) => {
      if (!item.deleted) {
        const v = item.content.getContent()[item.length - 1];
        map2[key] = v instanceof AbstractType ? v.toJSON() : v;
      }
    });
    return map2;
  }
  /**
   * Returns the size of the YMap (count of key/value pairs)
   *
   * @return {number}
   */
  get size() {
    return [...createMapIterator(this)].length;
  }
  /**
   * Returns the keys for each element in the YMap Type.
   *
   * @return {IterableIterator<string>}
   */
  keys() {
    return iteratorMap(
      createMapIterator(this),
      /** @param {any} v */
      (v) => v[0]
    );
  }
  /**
   * Returns the values for each element in the YMap Type.
   *
   * @return {IterableIterator<MapType>}
   */
  values() {
    return iteratorMap(
      createMapIterator(this),
      /** @param {any} v */
      (v) => v[1].content.getContent()[v[1].length - 1]
    );
  }
  /**
   * Returns an Iterator of [key, value] pairs
   *
   * @return {IterableIterator<[string, MapType]>}
   */
  entries() {
    return iteratorMap(
      createMapIterator(this),
      /** @param {any} v */
      (v) => (
        /** @type {any} */
        [v[0], v[1].content.getContent()[v[1].length - 1]]
      )
    );
  }
  /**
   * Executes a provided function on once on every key-value pair.
   *
   * @param {function(MapType,string,YMap<MapType>):void} f A function to execute on every element of this YArray.
   */
  forEach(f) {
    this.doc ?? warnPrematureAccess();
    this._map.forEach((item, key) => {
      if (!item.deleted) {
        f(item.content.getContent()[item.length - 1], key, this);
      }
    });
  }
  /**
   * Returns an Iterator of [key, value] pairs
   *
   * @return {IterableIterator<[string, MapType]>}
   */
  [Symbol.iterator]() {
    return this.entries();
  }
  /**
   * Remove a specified element from this YMap.
   *
   * @param {string} key The key of the element to remove.
   */
  delete(key) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeMapDelete(transaction, this, key);
      });
    } else {
      this._prelimContent.delete(key);
    }
  }
  /**
   * Adds or updates an element with a specified key and value.
   * @template {MapType} VAL
   *
   * @param {string} key The key of the element to add to this YMap
   * @param {VAL} value The value of the element to add
   * @return {VAL}
   */
  set(key, value) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeMapSet(
          transaction,
          this,
          key,
          /** @type {any} */
          value
        );
      });
    } else {
      this._prelimContent.set(key, value);
    }
    return value;
  }
  /**
   * Returns a specified element from this YMap.
   *
   * @param {string} key
   * @return {MapType|undefined}
   */
  get(key) {
    return (
      /** @type {any} */
      typeMapGet(this, key)
    );
  }
  /**
   * Returns a boolean indicating whether the specified key exists or not.
   *
   * @param {string} key The key to test.
   * @return {boolean}
   */
  has(key) {
    return typeMapHas(this, key);
  }
  /**
   * Removes all elements from this YMap.
   */
  clear() {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        this.forEach(function(_value, key, map2) {
          typeMapDelete(transaction, map2, key);
        });
      });
    } else {
      this._prelimContent.clear();
    }
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   */
  _write(encoder) {
    encoder.writeTypeRef(YMapRefID);
  }
};
var readYMap = (_decoder) => new YMap();
var equalAttrs = (a, b) => a === b || typeof a === "object" && typeof b === "object" && a && b && equalFlat(a, b);
var ItemTextListPosition = class {
  /**
   * @param {Item|null} left
   * @param {Item|null} right
   * @param {number} index
   * @param {Map<string,any>} currentAttributes
   */
  constructor(left, right, index, currentAttributes) {
    this.left = left;
    this.right = right;
    this.index = index;
    this.currentAttributes = currentAttributes;
  }
  /**
   * Only call this if you know that this.right is defined
   */
  forward() {
    if (this.right === null) {
      unexpectedCase();
    }
    switch (this.right.content.constructor) {
      case ContentFormat:
        if (!this.right.deleted) {
          updateCurrentAttributes(
            this.currentAttributes,
            /** @type {ContentFormat} */
            this.right.content
          );
        }
        break;
      default:
        if (!this.right.deleted) {
          this.index += this.right.length;
        }
        break;
    }
    this.left = this.right;
    this.right = this.right.right;
  }
};
var findNextPosition = (transaction, pos, count2) => {
  while (pos.right !== null && count2 > 0) {
    switch (pos.right.content.constructor) {
      case ContentFormat:
        if (!pos.right.deleted) {
          updateCurrentAttributes(
            pos.currentAttributes,
            /** @type {ContentFormat} */
            pos.right.content
          );
        }
        break;
      default:
        if (!pos.right.deleted) {
          if (count2 < pos.right.length) {
            getItemCleanStart(transaction, createID(pos.right.id.client, pos.right.id.clock + count2));
          }
          pos.index += pos.right.length;
          count2 -= pos.right.length;
        }
        break;
    }
    pos.left = pos.right;
    pos.right = pos.right.right;
  }
  return pos;
};
var findPosition = (transaction, parent, index, useSearchMarker) => {
  const currentAttributes = /* @__PURE__ */ new Map();
  const marker = useSearchMarker ? findMarker(parent, index) : null;
  if (marker) {
    const pos = new ItemTextListPosition(marker.p.left, marker.p, marker.index, currentAttributes);
    return findNextPosition(transaction, pos, index - marker.index);
  } else {
    const pos = new ItemTextListPosition(null, parent._start, 0, currentAttributes);
    return findNextPosition(transaction, pos, index);
  }
};
var insertNegatedAttributes = (transaction, parent, currPos, negatedAttributes) => {
  while (currPos.right !== null && (currPos.right.deleted === true || currPos.right.content.constructor === ContentFormat && equalAttrs(
    negatedAttributes.get(
      /** @type {ContentFormat} */
      currPos.right.content.key
    ),
    /** @type {ContentFormat} */
    currPos.right.content.value
  ))) {
    if (!currPos.right.deleted) {
      negatedAttributes.delete(
        /** @type {ContentFormat} */
        currPos.right.content.key
      );
    }
    currPos.forward();
  }
  const doc2 = transaction.doc;
  const ownClientId = doc2.clientID;
  negatedAttributes.forEach((val, key) => {
    const left = currPos.left;
    const right = currPos.right;
    const nextFormat = new Item(createID(ownClientId, getState(doc2.store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentFormat(key, val));
    nextFormat.integrate(transaction, 0);
    currPos.right = nextFormat;
    currPos.forward();
  });
};
var updateCurrentAttributes = (currentAttributes, format) => {
  const { key, value } = format;
  if (value === null) {
    currentAttributes.delete(key);
  } else {
    currentAttributes.set(key, value);
  }
};
var minimizeAttributeChanges = (currPos, attributes) => {
  while (true) {
    if (currPos.right === null) {
      break;
    } else if (currPos.right.deleted || currPos.right.content.constructor === ContentFormat && equalAttrs(
      attributes[
        /** @type {ContentFormat} */
        currPos.right.content.key
      ] ?? null,
      /** @type {ContentFormat} */
      currPos.right.content.value
    ))
      ;
    else {
      break;
    }
    currPos.forward();
  }
};
var insertAttributes = (transaction, parent, currPos, attributes) => {
  const doc2 = transaction.doc;
  const ownClientId = doc2.clientID;
  const negatedAttributes = /* @__PURE__ */ new Map();
  for (const key in attributes) {
    const val = attributes[key];
    const currentVal = currPos.currentAttributes.get(key) ?? null;
    if (!equalAttrs(currentVal, val)) {
      negatedAttributes.set(key, currentVal);
      const { left, right } = currPos;
      currPos.right = new Item(createID(ownClientId, getState(doc2.store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, new ContentFormat(key, val));
      currPos.right.integrate(transaction, 0);
      currPos.forward();
    }
  }
  return negatedAttributes;
};
var insertText = (transaction, parent, currPos, text2, attributes) => {
  currPos.currentAttributes.forEach((_val, key) => {
    if (attributes[key] === void 0) {
      attributes[key] = null;
    }
  });
  const doc2 = transaction.doc;
  const ownClientId = doc2.clientID;
  minimizeAttributeChanges(currPos, attributes);
  const negatedAttributes = insertAttributes(transaction, parent, currPos, attributes);
  const content = text2.constructor === String ? new ContentString(
    /** @type {string} */
    text2
  ) : text2 instanceof AbstractType ? new ContentType(text2) : new ContentEmbed(text2);
  let { left, right, index } = currPos;
  if (parent._searchMarker) {
    updateMarkerChanges(parent._searchMarker, currPos.index, content.getLength());
  }
  right = new Item(createID(ownClientId, getState(doc2.store, ownClientId)), left, left && left.lastId, right, right && right.id, parent, null, content);
  right.integrate(transaction, 0);
  currPos.right = right;
  currPos.index = index;
  currPos.forward();
  insertNegatedAttributes(transaction, parent, currPos, negatedAttributes);
};
var formatText = (transaction, parent, currPos, length2, attributes) => {
  const doc2 = transaction.doc;
  const ownClientId = doc2.clientID;
  minimizeAttributeChanges(currPos, attributes);
  const negatedAttributes = insertAttributes(transaction, parent, currPos, attributes);
  iterationLoop:
    while (currPos.right !== null && (length2 > 0 || negatedAttributes.size > 0 && (currPos.right.deleted || currPos.right.content.constructor === ContentFormat))) {
      if (!currPos.right.deleted) {
        switch (currPos.right.content.constructor) {
          case ContentFormat: {
            const { key, value } = (
              /** @type {ContentFormat} */
              currPos.right.content
            );
            const attr = attributes[key];
            if (attr !== void 0) {
              if (equalAttrs(attr, value)) {
                negatedAttributes.delete(key);
              } else {
                if (length2 === 0) {
                  break iterationLoop;
                }
                negatedAttributes.set(key, value);
              }
              currPos.right.delete(transaction);
            } else {
              currPos.currentAttributes.set(key, value);
            }
            break;
          }
          default:
            if (length2 < currPos.right.length) {
              getItemCleanStart(transaction, createID(currPos.right.id.client, currPos.right.id.clock + length2));
            }
            length2 -= currPos.right.length;
            break;
        }
      }
      currPos.forward();
    }
  if (length2 > 0) {
    let newlines = "";
    for (; length2 > 0; length2--) {
      newlines += "\n";
    }
    currPos.right = new Item(createID(ownClientId, getState(doc2.store, ownClientId)), currPos.left, currPos.left && currPos.left.lastId, currPos.right, currPos.right && currPos.right.id, parent, null, new ContentString(newlines));
    currPos.right.integrate(transaction, 0);
    currPos.forward();
  }
  insertNegatedAttributes(transaction, parent, currPos, negatedAttributes);
};
var cleanupFormattingGap = (transaction, start, curr, startAttributes, currAttributes) => {
  let end = start;
  const endFormats = create();
  while (end && (!end.countable || end.deleted)) {
    if (!end.deleted && end.content.constructor === ContentFormat) {
      const cf = (
        /** @type {ContentFormat} */
        end.content
      );
      endFormats.set(cf.key, cf);
    }
    end = end.right;
  }
  let cleanups = 0;
  let reachedCurr = false;
  while (start !== end) {
    if (curr === start) {
      reachedCurr = true;
    }
    if (!start.deleted) {
      const content = start.content;
      switch (content.constructor) {
        case ContentFormat: {
          const { key, value } = (
            /** @type {ContentFormat} */
            content
          );
          const startAttrValue = startAttributes.get(key) ?? null;
          if (endFormats.get(key) !== content || startAttrValue === value) {
            start.delete(transaction);
            cleanups++;
            if (!reachedCurr && (currAttributes.get(key) ?? null) === value && startAttrValue !== value) {
              if (startAttrValue === null) {
                currAttributes.delete(key);
              } else {
                currAttributes.set(key, startAttrValue);
              }
            }
          }
          if (!reachedCurr && !start.deleted) {
            updateCurrentAttributes(
              currAttributes,
              /** @type {ContentFormat} */
              content
            );
          }
          break;
        }
      }
    }
    start = /** @type {Item} */
    start.right;
  }
  return cleanups;
};
var cleanupContextlessFormattingGap = (transaction, item) => {
  while (item && item.right && (item.right.deleted || !item.right.countable)) {
    item = item.right;
  }
  const attrs = /* @__PURE__ */ new Set();
  while (item && (item.deleted || !item.countable)) {
    if (!item.deleted && item.content.constructor === ContentFormat) {
      const key = (
        /** @type {ContentFormat} */
        item.content.key
      );
      if (attrs.has(key)) {
        item.delete(transaction);
      } else {
        attrs.add(key);
      }
    }
    item = item.left;
  }
};
var cleanupYTextFormatting = (type) => {
  let res = 0;
  transact(
    /** @type {Doc} */
    type.doc,
    (transaction) => {
      let start = (
        /** @type {Item} */
        type._start
      );
      let end = type._start;
      let startAttributes = create();
      const currentAttributes = copy(startAttributes);
      while (end) {
        if (end.deleted === false) {
          switch (end.content.constructor) {
            case ContentFormat:
              updateCurrentAttributes(
                currentAttributes,
                /** @type {ContentFormat} */
                end.content
              );
              break;
            default:
              res += cleanupFormattingGap(transaction, start, end, startAttributes, currentAttributes);
              startAttributes = copy(currentAttributes);
              start = end;
              break;
          }
        }
        end = end.right;
      }
    }
  );
  return res;
};
var cleanupYTextAfterTransaction = (transaction) => {
  const needFullCleanup = /* @__PURE__ */ new Set();
  const doc2 = transaction.doc;
  for (const [client, afterClock] of transaction.afterState.entries()) {
    const clock = transaction.beforeState.get(client) || 0;
    if (afterClock === clock) {
      continue;
    }
    iterateStructs(
      transaction,
      /** @type {Array<Item|GC>} */
      doc2.store.clients.get(client),
      clock,
      afterClock,
      (item) => {
        if (!item.deleted && /** @type {Item} */
        item.content.constructor === ContentFormat && item.constructor !== GC) {
          needFullCleanup.add(
            /** @type {any} */
            item.parent
          );
        }
      }
    );
  }
  transact(doc2, (t) => {
    iterateDeletedStructs(transaction, transaction.deleteSet, (item) => {
      if (item instanceof GC || !/** @type {YText} */
      item.parent._hasFormatting || needFullCleanup.has(
        /** @type {YText} */
        item.parent
      )) {
        return;
      }
      const parent = (
        /** @type {YText} */
        item.parent
      );
      if (item.content.constructor === ContentFormat) {
        needFullCleanup.add(parent);
      } else {
        cleanupContextlessFormattingGap(t, item);
      }
    });
    for (const yText of needFullCleanup) {
      cleanupYTextFormatting(yText);
    }
  });
};
var deleteText = (transaction, currPos, length2) => {
  const startLength = length2;
  const startAttrs = copy(currPos.currentAttributes);
  const start = currPos.right;
  while (length2 > 0 && currPos.right !== null) {
    if (currPos.right.deleted === false) {
      switch (currPos.right.content.constructor) {
        case ContentType:
        case ContentEmbed:
        case ContentString:
          if (length2 < currPos.right.length) {
            getItemCleanStart(transaction, createID(currPos.right.id.client, currPos.right.id.clock + length2));
          }
          length2 -= currPos.right.length;
          currPos.right.delete(transaction);
          break;
      }
    }
    currPos.forward();
  }
  if (start) {
    cleanupFormattingGap(transaction, start, currPos.right, startAttrs, currPos.currentAttributes);
  }
  const parent = (
    /** @type {AbstractType<any>} */
    /** @type {Item} */
    (currPos.left || currPos.right).parent
  );
  if (parent._searchMarker) {
    updateMarkerChanges(parent._searchMarker, currPos.index, -startLength + length2);
  }
  return currPos;
};
var YTextEvent = class extends YEvent {
  /**
   * @param {YText} ytext
   * @param {Transaction} transaction
   * @param {Set<any>} subs The keys that changed
   */
  constructor(ytext, transaction, subs) {
    super(ytext, transaction);
    this.childListChanged = false;
    this.keysChanged = /* @__PURE__ */ new Set();
    subs.forEach((sub) => {
      if (sub === null) {
        this.childListChanged = true;
      } else {
        this.keysChanged.add(sub);
      }
    });
  }
  /**
   * @type {{added:Set<Item>,deleted:Set<Item>,keys:Map<string,{action:'add'|'update'|'delete',oldValue:any}>,delta:Array<{insert?:Array<any>|string, delete?:number, retain?:number}>}}
   */
  get changes() {
    if (this._changes === null) {
      const changes = {
        keys: this.keys,
        delta: this.delta,
        added: /* @__PURE__ */ new Set(),
        deleted: /* @__PURE__ */ new Set()
      };
      this._changes = changes;
    }
    return (
      /** @type {any} */
      this._changes
    );
  }
  /**
   * Compute the changes in the delta format.
   * A {@link https://quilljs.com/docs/delta/|Quill Delta}) that represents the changes on the document.
   *
   * @type {Array<{insert?:string|object|AbstractType<any>, delete?:number, retain?:number, attributes?: Object<string,any>}>}
   *
   * @public
   */
  get delta() {
    if (this._delta === null) {
      const y = (
        /** @type {Doc} */
        this.target.doc
      );
      const delta = [];
      transact(y, (transaction) => {
        const currentAttributes = /* @__PURE__ */ new Map();
        const oldAttributes = /* @__PURE__ */ new Map();
        let item = this.target._start;
        let action = null;
        const attributes = {};
        let insert = "";
        let retain = 0;
        let deleteLen = 0;
        const addOp = () => {
          if (action !== null) {
            let op = null;
            switch (action) {
              case "delete":
                if (deleteLen > 0) {
                  op = { delete: deleteLen };
                }
                deleteLen = 0;
                break;
              case "insert":
                if (typeof insert === "object" || insert.length > 0) {
                  op = { insert };
                  if (currentAttributes.size > 0) {
                    op.attributes = {};
                    currentAttributes.forEach((value, key) => {
                      if (value !== null) {
                        op.attributes[key] = value;
                      }
                    });
                  }
                }
                insert = "";
                break;
              case "retain":
                if (retain > 0) {
                  op = { retain };
                  if (!isEmpty(attributes)) {
                    op.attributes = assign({}, attributes);
                  }
                }
                retain = 0;
                break;
            }
            if (op)
              delta.push(op);
            action = null;
          }
        };
        while (item !== null) {
          switch (item.content.constructor) {
            case ContentType:
            case ContentEmbed:
              if (this.adds(item)) {
                if (!this.deletes(item)) {
                  addOp();
                  action = "insert";
                  insert = item.content.getContent()[0];
                  addOp();
                }
              } else if (this.deletes(item)) {
                if (action !== "delete") {
                  addOp();
                  action = "delete";
                }
                deleteLen += 1;
              } else if (!item.deleted) {
                if (action !== "retain") {
                  addOp();
                  action = "retain";
                }
                retain += 1;
              }
              break;
            case ContentString:
              if (this.adds(item)) {
                if (!this.deletes(item)) {
                  if (action !== "insert") {
                    addOp();
                    action = "insert";
                  }
                  insert += /** @type {ContentString} */
                  item.content.str;
                }
              } else if (this.deletes(item)) {
                if (action !== "delete") {
                  addOp();
                  action = "delete";
                }
                deleteLen += item.length;
              } else if (!item.deleted) {
                if (action !== "retain") {
                  addOp();
                  action = "retain";
                }
                retain += item.length;
              }
              break;
            case ContentFormat: {
              const { key, value } = (
                /** @type {ContentFormat} */
                item.content
              );
              if (this.adds(item)) {
                if (!this.deletes(item)) {
                  const curVal = currentAttributes.get(key) ?? null;
                  if (!equalAttrs(curVal, value)) {
                    if (action === "retain") {
                      addOp();
                    }
                    if (equalAttrs(value, oldAttributes.get(key) ?? null)) {
                      delete attributes[key];
                    } else {
                      attributes[key] = value;
                    }
                  } else if (value !== null) {
                    item.delete(transaction);
                  }
                }
              } else if (this.deletes(item)) {
                oldAttributes.set(key, value);
                const curVal = currentAttributes.get(key) ?? null;
                if (!equalAttrs(curVal, value)) {
                  if (action === "retain") {
                    addOp();
                  }
                  attributes[key] = curVal;
                }
              } else if (!item.deleted) {
                oldAttributes.set(key, value);
                const attr = attributes[key];
                if (attr !== void 0) {
                  if (!equalAttrs(attr, value)) {
                    if (action === "retain") {
                      addOp();
                    }
                    if (value === null) {
                      delete attributes[key];
                    } else {
                      attributes[key] = value;
                    }
                  } else if (attr !== null) {
                    item.delete(transaction);
                  }
                }
              }
              if (!item.deleted) {
                if (action === "insert") {
                  addOp();
                }
                updateCurrentAttributes(
                  currentAttributes,
                  /** @type {ContentFormat} */
                  item.content
                );
              }
              break;
            }
          }
          item = item.right;
        }
        addOp();
        while (delta.length > 0) {
          const lastOp = delta[delta.length - 1];
          if (lastOp.retain !== void 0 && lastOp.attributes === void 0) {
            delta.pop();
          } else {
            break;
          }
        }
      });
      this._delta = delta;
    }
    return (
      /** @type {any} */
      this._delta
    );
  }
};
var YText = class _YText extends AbstractType {
  /**
   * @param {String} [string] The initial value of the YText.
   */
  constructor(string) {
    super();
    this._pending = string !== void 0 ? [() => this.insert(0, string)] : [];
    this._searchMarker = [];
    this._hasFormatting = false;
  }
  /**
   * Number of characters of this text type.
   *
   * @type {number}
   */
  get length() {
    this.doc ?? warnPrematureAccess();
    return this._length;
  }
  /**
   * @param {Doc} y
   * @param {Item} item
   */
  _integrate(y, item) {
    super._integrate(y, item);
    try {
      this._pending.forEach((f) => f());
    } catch (e) {
      console.error(e);
    }
    this._pending = null;
  }
  _copy() {
    return new _YText();
  }
  /**
   * Makes a copy of this data type that can be included somewhere else.
   *
   * Note that the content is only readable _after_ it has been included somewhere in the Ydoc.
   *
   * @return {YText}
   */
  clone() {
    const text2 = new _YText();
    text2.applyDelta(this.toDelta());
    return text2;
  }
  /**
   * Creates YTextEvent and calls observers.
   *
   * @param {Transaction} transaction
   * @param {Set<null|string>} parentSubs Keys changed on this type. `null` if list was modified.
   */
  _callObserver(transaction, parentSubs) {
    super._callObserver(transaction, parentSubs);
    const event = new YTextEvent(this, transaction, parentSubs);
    callTypeObservers(this, transaction, event);
    if (!transaction.local && this._hasFormatting) {
      transaction._needFormattingCleanup = true;
    }
  }
  /**
   * Returns the unformatted string representation of this YText type.
   *
   * @public
   */
  toString() {
    this.doc ?? warnPrematureAccess();
    let str = "";
    let n = this._start;
    while (n !== null) {
      if (!n.deleted && n.countable && n.content.constructor === ContentString) {
        str += /** @type {ContentString} */
        n.content.str;
      }
      n = n.right;
    }
    return str;
  }
  /**
   * Returns the unformatted string representation of this YText type.
   *
   * @return {string}
   * @public
   */
  toJSON() {
    return this.toString();
  }
  /**
   * Apply a {@link Delta} on this shared YText type.
   *
   * @param {Array<any>} delta The changes to apply on this element.
   * @param {object}  opts
   * @param {boolean} [opts.sanitize] Sanitize input delta. Removes ending newlines if set to true.
   *
   *
   * @public
   */
  applyDelta(delta, { sanitize = true } = {}) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        const currPos = new ItemTextListPosition(null, this._start, 0, /* @__PURE__ */ new Map());
        for (let i = 0; i < delta.length; i++) {
          const op = delta[i];
          if (op.insert !== void 0) {
            const ins = !sanitize && typeof op.insert === "string" && i === delta.length - 1 && currPos.right === null && op.insert.slice(-1) === "\n" ? op.insert.slice(0, -1) : op.insert;
            if (typeof ins !== "string" || ins.length > 0) {
              insertText(transaction, this, currPos, ins, op.attributes || {});
            }
          } else if (op.retain !== void 0) {
            formatText(transaction, this, currPos, op.retain, op.attributes || {});
          } else if (op.delete !== void 0) {
            deleteText(transaction, currPos, op.delete);
          }
        }
      });
    } else {
      this._pending.push(() => this.applyDelta(delta));
    }
  }
  /**
   * Returns the Delta representation of this YText type.
   *
   * @param {Snapshot} [snapshot]
   * @param {Snapshot} [prevSnapshot]
   * @param {function('removed' | 'added', ID):any} [computeYChange]
   * @return {any} The Delta representation of this type.
   *
   * @public
   */
  toDelta(snapshot, prevSnapshot, computeYChange) {
    this.doc ?? warnPrematureAccess();
    const ops = [];
    const currentAttributes = /* @__PURE__ */ new Map();
    const doc2 = (
      /** @type {Doc} */
      this.doc
    );
    let str = "";
    let n = this._start;
    function packStr() {
      if (str.length > 0) {
        const attributes = {};
        let addAttributes = false;
        currentAttributes.forEach((value, key) => {
          addAttributes = true;
          attributes[key] = value;
        });
        const op = { insert: str };
        if (addAttributes) {
          op.attributes = attributes;
        }
        ops.push(op);
        str = "";
      }
    }
    const computeDelta = () => {
      while (n !== null) {
        if (isVisible(n, snapshot) || prevSnapshot !== void 0 && isVisible(n, prevSnapshot)) {
          switch (n.content.constructor) {
            case ContentString: {
              const cur = currentAttributes.get("ychange");
              if (snapshot !== void 0 && !isVisible(n, snapshot)) {
                if (cur === void 0 || cur.user !== n.id.client || cur.type !== "removed") {
                  packStr();
                  currentAttributes.set("ychange", computeYChange ? computeYChange("removed", n.id) : { type: "removed" });
                }
              } else if (prevSnapshot !== void 0 && !isVisible(n, prevSnapshot)) {
                if (cur === void 0 || cur.user !== n.id.client || cur.type !== "added") {
                  packStr();
                  currentAttributes.set("ychange", computeYChange ? computeYChange("added", n.id) : { type: "added" });
                }
              } else if (cur !== void 0) {
                packStr();
                currentAttributes.delete("ychange");
              }
              str += /** @type {ContentString} */
              n.content.str;
              break;
            }
            case ContentType:
            case ContentEmbed: {
              packStr();
              const op = {
                insert: n.content.getContent()[0]
              };
              if (currentAttributes.size > 0) {
                const attrs = (
                  /** @type {Object<string,any>} */
                  {}
                );
                op.attributes = attrs;
                currentAttributes.forEach((value, key) => {
                  attrs[key] = value;
                });
              }
              ops.push(op);
              break;
            }
            case ContentFormat:
              if (isVisible(n, snapshot)) {
                packStr();
                updateCurrentAttributes(
                  currentAttributes,
                  /** @type {ContentFormat} */
                  n.content
                );
              }
              break;
          }
        }
        n = n.right;
      }
      packStr();
    };
    if (snapshot || prevSnapshot) {
      transact(doc2, (transaction) => {
        if (snapshot) {
          splitSnapshotAffectedStructs(transaction, snapshot);
        }
        if (prevSnapshot) {
          splitSnapshotAffectedStructs(transaction, prevSnapshot);
        }
        computeDelta();
      }, "cleanup");
    } else {
      computeDelta();
    }
    return ops;
  }
  /**
   * Insert text at a given index.
   *
   * @param {number} index The index at which to start inserting.
   * @param {String} text The text to insert at the specified position.
   * @param {TextAttributes} [attributes] Optionally define some formatting
   *                                    information to apply on the inserted
   *                                    Text.
   * @public
   */
  insert(index, text2, attributes) {
    if (text2.length <= 0) {
      return;
    }
    const y = this.doc;
    if (y !== null) {
      transact(y, (transaction) => {
        const pos = findPosition(transaction, this, index, !attributes);
        if (!attributes) {
          attributes = {};
          pos.currentAttributes.forEach((v, k) => {
            attributes[k] = v;
          });
        }
        insertText(transaction, this, pos, text2, attributes);
      });
    } else {
      this._pending.push(() => this.insert(index, text2, attributes));
    }
  }
  /**
   * Inserts an embed at a index.
   *
   * @param {number} index The index to insert the embed at.
   * @param {Object | AbstractType<any>} embed The Object that represents the embed.
   * @param {TextAttributes} [attributes] Attribute information to apply on the
   *                                    embed
   *
   * @public
   */
  insertEmbed(index, embed, attributes) {
    const y = this.doc;
    if (y !== null) {
      transact(y, (transaction) => {
        const pos = findPosition(transaction, this, index, !attributes);
        insertText(transaction, this, pos, embed, attributes || {});
      });
    } else {
      this._pending.push(() => this.insertEmbed(index, embed, attributes || {}));
    }
  }
  /**
   * Deletes text starting from an index.
   *
   * @param {number} index Index at which to start deleting.
   * @param {number} length The number of characters to remove. Defaults to 1.
   *
   * @public
   */
  delete(index, length2) {
    if (length2 === 0) {
      return;
    }
    const y = this.doc;
    if (y !== null) {
      transact(y, (transaction) => {
        deleteText(transaction, findPosition(transaction, this, index, true), length2);
      });
    } else {
      this._pending.push(() => this.delete(index, length2));
    }
  }
  /**
   * Assigns properties to a range of text.
   *
   * @param {number} index The position where to start formatting.
   * @param {number} length The amount of characters to assign properties to.
   * @param {TextAttributes} attributes Attribute information to apply on the
   *                                    text.
   *
   * @public
   */
  format(index, length2, attributes) {
    if (length2 === 0) {
      return;
    }
    const y = this.doc;
    if (y !== null) {
      transact(y, (transaction) => {
        const pos = findPosition(transaction, this, index, false);
        if (pos.right === null) {
          return;
        }
        formatText(transaction, this, pos, length2, attributes);
      });
    } else {
      this._pending.push(() => this.format(index, length2, attributes));
    }
  }
  /**
   * Removes an attribute.
   *
   * @note Xml-Text nodes don't have attributes. You can use this feature to assign properties to complete text-blocks.
   *
   * @param {String} attributeName The attribute name that is to be removed.
   *
   * @public
   */
  removeAttribute(attributeName) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeMapDelete(transaction, this, attributeName);
      });
    } else {
      this._pending.push(() => this.removeAttribute(attributeName));
    }
  }
  /**
   * Sets or updates an attribute.
   *
   * @note Xml-Text nodes don't have attributes. You can use this feature to assign properties to complete text-blocks.
   *
   * @param {String} attributeName The attribute name that is to be set.
   * @param {any} attributeValue The attribute value that is to be set.
   *
   * @public
   */
  setAttribute(attributeName, attributeValue) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeMapSet(transaction, this, attributeName, attributeValue);
      });
    } else {
      this._pending.push(() => this.setAttribute(attributeName, attributeValue));
    }
  }
  /**
   * Returns an attribute value that belongs to the attribute name.
   *
   * @note Xml-Text nodes don't have attributes. You can use this feature to assign properties to complete text-blocks.
   *
   * @param {String} attributeName The attribute name that identifies the
   *                               queried value.
   * @return {any} The queried attribute value.
   *
   * @public
   */
  getAttribute(attributeName) {
    return (
      /** @type {any} */
      typeMapGet(this, attributeName)
    );
  }
  /**
   * Returns all attribute name/value pairs in a JSON Object.
   *
   * @note Xml-Text nodes don't have attributes. You can use this feature to assign properties to complete text-blocks.
   *
   * @return {Object<string, any>} A JSON Object that describes the attributes.
   *
   * @public
   */
  getAttributes() {
    return typeMapGetAll(this);
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   */
  _write(encoder) {
    encoder.writeTypeRef(YTextRefID);
  }
};
var readYText = (_decoder) => new YText();
var YXmlTreeWalker = class {
  /**
   * @param {YXmlFragment | YXmlElement} root
   * @param {function(AbstractType<any>):boolean} [f]
   */
  constructor(root, f = () => true) {
    this._filter = f;
    this._root = root;
    this._currentNode = /** @type {Item} */
    root._start;
    this._firstCall = true;
    root.doc ?? warnPrematureAccess();
  }
  [Symbol.iterator]() {
    return this;
  }
  /**
   * Get the next node.
   *
   * @return {IteratorResult<YXmlElement|YXmlText|YXmlHook>} The next node.
   *
   * @public
   */
  next() {
    let n = this._currentNode;
    let type = n && n.content && /** @type {any} */
    n.content.type;
    if (n !== null && (!this._firstCall || n.deleted || !this._filter(type))) {
      do {
        type = /** @type {any} */
        n.content.type;
        if (!n.deleted && (type.constructor === YXmlElement || type.constructor === YXmlFragment) && type._start !== null) {
          n = type._start;
        } else {
          while (n !== null) {
            const nxt = n.next;
            if (nxt !== null) {
              n = nxt;
              break;
            } else if (n.parent === this._root) {
              n = null;
            } else {
              n = /** @type {AbstractType<any>} */
              n.parent._item;
            }
          }
        }
      } while (n !== null && (n.deleted || !this._filter(
        /** @type {ContentType} */
        n.content.type
      )));
    }
    this._firstCall = false;
    if (n === null) {
      return { value: void 0, done: true };
    }
    this._currentNode = n;
    return { value: (
      /** @type {any} */
      n.content.type
    ), done: false };
  }
};
var YXmlFragment = class _YXmlFragment extends AbstractType {
  constructor() {
    super();
    this._prelimContent = [];
  }
  /**
   * @type {YXmlElement|YXmlText|null}
   */
  get firstChild() {
    const first = this._first;
    return first ? first.content.getContent()[0] : null;
  }
  /**
   * Integrate this type into the Yjs instance.
   *
   * * Save this struct in the os
   * * This type is sent to other client
   * * Observer functions are fired
   *
   * @param {Doc} y The Yjs instance
   * @param {Item} item
   */
  _integrate(y, item) {
    super._integrate(y, item);
    this.insert(
      0,
      /** @type {Array<any>} */
      this._prelimContent
    );
    this._prelimContent = null;
  }
  _copy() {
    return new _YXmlFragment();
  }
  /**
   * Makes a copy of this data type that can be included somewhere else.
   *
   * Note that the content is only readable _after_ it has been included somewhere in the Ydoc.
   *
   * @return {YXmlFragment}
   */
  clone() {
    const el = new _YXmlFragment();
    el.insert(0, this.toArray().map((item) => item instanceof AbstractType ? item.clone() : item));
    return el;
  }
  get length() {
    this.doc ?? warnPrematureAccess();
    return this._prelimContent === null ? this._length : this._prelimContent.length;
  }
  /**
   * Create a subtree of childNodes.
   *
   * @example
   * const walker = elem.createTreeWalker(dom => dom.nodeName === 'div')
   * for (let node in walker) {
   *   // `node` is a div node
   *   nop(node)
   * }
   *
   * @param {function(AbstractType<any>):boolean} filter Function that is called on each child element and
   *                          returns a Boolean indicating whether the child
   *                          is to be included in the subtree.
   * @return {YXmlTreeWalker} A subtree and a position within it.
   *
   * @public
   */
  createTreeWalker(filter) {
    return new YXmlTreeWalker(this, filter);
  }
  /**
   * Returns the first YXmlElement that matches the query.
   * Similar to DOM's {@link querySelector}.
   *
   * Query support:
   *   - tagname
   * TODO:
   *   - id
   *   - attribute
   *
   * @param {CSS_Selector} query The query on the children.
   * @return {YXmlElement|YXmlText|YXmlHook|null} The first element that matches the query or null.
   *
   * @public
   */
  querySelector(query) {
    query = query.toUpperCase();
    const iterator = new YXmlTreeWalker(this, (element2) => element2.nodeName && element2.nodeName.toUpperCase() === query);
    const next = iterator.next();
    if (next.done) {
      return null;
    } else {
      return next.value;
    }
  }
  /**
   * Returns all YXmlElements that match the query.
   * Similar to Dom's {@link querySelectorAll}.
   *
   * @todo Does not yet support all queries. Currently only query by tagName.
   *
   * @param {CSS_Selector} query The query on the children
   * @return {Array<YXmlElement|YXmlText|YXmlHook|null>} The elements that match this query.
   *
   * @public
   */
  querySelectorAll(query) {
    query = query.toUpperCase();
    return from(new YXmlTreeWalker(this, (element2) => element2.nodeName && element2.nodeName.toUpperCase() === query));
  }
  /**
   * Creates YXmlEvent and calls observers.
   *
   * @param {Transaction} transaction
   * @param {Set<null|string>} parentSubs Keys changed on this type. `null` if list was modified.
   */
  _callObserver(transaction, parentSubs) {
    callTypeObservers(this, transaction, new YXmlEvent(this, parentSubs, transaction));
  }
  /**
   * Get the string representation of all the children of this YXmlFragment.
   *
   * @return {string} The string representation of all children.
   */
  toString() {
    return typeListMap(this, (xml) => xml.toString()).join("");
  }
  /**
   * @return {string}
   */
  toJSON() {
    return this.toString();
  }
  /**
   * Creates a Dom Element that mirrors this YXmlElement.
   *
   * @param {Document} [_document=document] The document object (you must define
   *                                        this when calling this method in
   *                                        nodejs)
   * @param {Object<string, any>} [hooks={}] Optional property to customize how hooks
   *                                             are presented in the DOM
   * @param {any} [binding] You should not set this property. This is
   *                               used if DomBinding wants to create a
   *                               association to the created DOM type.
   * @return {Node} The {@link https://developer.mozilla.org/en-US/docs/Web/API/Element|Dom Element}
   *
   * @public
   */
  toDOM(_document = document, hooks = {}, binding) {
    const fragment2 = _document.createDocumentFragment();
    if (binding !== void 0) {
      binding._createAssociation(fragment2, this);
    }
    typeListForEach(this, (xmlType) => {
      fragment2.insertBefore(xmlType.toDOM(_document, hooks, binding), null);
    });
    return fragment2;
  }
  /**
   * Inserts new content at an index.
   *
   * @example
   *  // Insert character 'a' at position 0
   *  xml.insert(0, [new Y.XmlText('text')])
   *
   * @param {number} index The index to insert content at
   * @param {Array<YXmlElement|YXmlText>} content The array of content
   */
  insert(index, content) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeListInsertGenerics(transaction, this, index, content);
      });
    } else {
      this._prelimContent.splice(index, 0, ...content);
    }
  }
  /**
   * Inserts new content at an index.
   *
   * @example
   *  // Insert character 'a' at position 0
   *  xml.insert(0, [new Y.XmlText('text')])
   *
   * @param {null|Item|YXmlElement|YXmlText} ref The index to insert content at
   * @param {Array<YXmlElement|YXmlText>} content The array of content
   */
  insertAfter(ref, content) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        const refItem = ref && ref instanceof AbstractType ? ref._item : ref;
        typeListInsertGenericsAfter(transaction, this, refItem, content);
      });
    } else {
      const pc = (
        /** @type {Array<any>} */
        this._prelimContent
      );
      const index = ref === null ? 0 : pc.findIndex((el) => el === ref) + 1;
      if (index === 0 && ref !== null) {
        throw create3("Reference item not found");
      }
      pc.splice(index, 0, ...content);
    }
  }
  /**
   * Deletes elements starting from an index.
   *
   * @param {number} index Index at which to start deleting elements
   * @param {number} [length=1] The number of elements to remove. Defaults to 1.
   */
  delete(index, length2 = 1) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeListDelete(transaction, this, index, length2);
      });
    } else {
      this._prelimContent.splice(index, length2);
    }
  }
  /**
   * Transforms this YArray to a JavaScript Array.
   *
   * @return {Array<YXmlElement|YXmlText|YXmlHook>}
   */
  toArray() {
    return typeListToArray(this);
  }
  /**
   * Appends content to this YArray.
   *
   * @param {Array<YXmlElement|YXmlText>} content Array of content to append.
   */
  push(content) {
    this.insert(this.length, content);
  }
  /**
   * Prepends content to this YArray.
   *
   * @param {Array<YXmlElement|YXmlText>} content Array of content to prepend.
   */
  unshift(content) {
    this.insert(0, content);
  }
  /**
   * Returns the i-th element from a YArray.
   *
   * @param {number} index The index of the element to return from the YArray
   * @return {YXmlElement|YXmlText}
   */
  get(index) {
    return typeListGet(this, index);
  }
  /**
   * Returns a portion of this YXmlFragment into a JavaScript Array selected
   * from start to end (end not included).
   *
   * @param {number} [start]
   * @param {number} [end]
   * @return {Array<YXmlElement|YXmlText>}
   */
  slice(start = 0, end = this.length) {
    return typeListSlice(this, start, end);
  }
  /**
   * Executes a provided function on once on every child element.
   *
   * @param {function(YXmlElement|YXmlText,number, typeof self):void} f A function to execute on every element of this YArray.
   */
  forEach(f) {
    typeListForEach(this, f);
  }
  /**
   * Transform the properties of this type to binary and write it to an
   * BinaryEncoder.
   *
   * This is called when this Item is sent to a remote peer.
   *
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder The encoder to write data to.
   */
  _write(encoder) {
    encoder.writeTypeRef(YXmlFragmentRefID);
  }
};
var readYXmlFragment = (_decoder) => new YXmlFragment();
var YXmlElement = class _YXmlElement extends YXmlFragment {
  constructor(nodeName = "UNDEFINED") {
    super();
    this.nodeName = nodeName;
    this._prelimAttrs = /* @__PURE__ */ new Map();
  }
  /**
   * @type {YXmlElement|YXmlText|null}
   */
  get nextSibling() {
    const n = this._item ? this._item.next : null;
    return n ? (
      /** @type {YXmlElement|YXmlText} */
      /** @type {ContentType} */
      n.content.type
    ) : null;
  }
  /**
   * @type {YXmlElement|YXmlText|null}
   */
  get prevSibling() {
    const n = this._item ? this._item.prev : null;
    return n ? (
      /** @type {YXmlElement|YXmlText} */
      /** @type {ContentType} */
      n.content.type
    ) : null;
  }
  /**
   * Integrate this type into the Yjs instance.
   *
   * * Save this struct in the os
   * * This type is sent to other client
   * * Observer functions are fired
   *
   * @param {Doc} y The Yjs instance
   * @param {Item} item
   */
  _integrate(y, item) {
    super._integrate(y, item);
    /** @type {Map<string, any>} */
    this._prelimAttrs.forEach((value, key) => {
      this.setAttribute(key, value);
    });
    this._prelimAttrs = null;
  }
  /**
   * Creates an Item with the same effect as this Item (without position effect)
   *
   * @return {YXmlElement}
   */
  _copy() {
    return new _YXmlElement(this.nodeName);
  }
  /**
   * Makes a copy of this data type that can be included somewhere else.
   *
   * Note that the content is only readable _after_ it has been included somewhere in the Ydoc.
   *
   * @return {YXmlElement<KV>}
   */
  clone() {
    const el = new _YXmlElement(this.nodeName);
    const attrs = this.getAttributes();
    forEach(attrs, (value, key) => {
      el.setAttribute(
        key,
        /** @type {any} */
        value
      );
    });
    el.insert(0, this.toArray().map((v) => v instanceof AbstractType ? v.clone() : v));
    return el;
  }
  /**
   * Returns the XML serialization of this YXmlElement.
   * The attributes are ordered by attribute-name, so you can easily use this
   * method to compare YXmlElements
   *
   * @return {string} The string representation of this type.
   *
   * @public
   */
  toString() {
    const attrs = this.getAttributes();
    const stringBuilder = [];
    const keys2 = [];
    for (const key in attrs) {
      keys2.push(key);
    }
    keys2.sort();
    const keysLen = keys2.length;
    for (let i = 0; i < keysLen; i++) {
      const key = keys2[i];
      stringBuilder.push(key + '="' + attrs[key] + '"');
    }
    const nodeName = this.nodeName.toLocaleLowerCase();
    const attrsString = stringBuilder.length > 0 ? " " + stringBuilder.join(" ") : "";
    return `<${nodeName}${attrsString}>${super.toString()}</${nodeName}>`;
  }
  /**
   * Removes an attribute from this YXmlElement.
   *
   * @param {string} attributeName The attribute name that is to be removed.
   *
   * @public
   */
  removeAttribute(attributeName) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeMapDelete(transaction, this, attributeName);
      });
    } else {
      this._prelimAttrs.delete(attributeName);
    }
  }
  /**
   * Sets or updates an attribute.
   *
   * @template {keyof KV & string} KEY
   *
   * @param {KEY} attributeName The attribute name that is to be set.
   * @param {KV[KEY]} attributeValue The attribute value that is to be set.
   *
   * @public
   */
  setAttribute(attributeName, attributeValue) {
    if (this.doc !== null) {
      transact(this.doc, (transaction) => {
        typeMapSet(transaction, this, attributeName, attributeValue);
      });
    } else {
      this._prelimAttrs.set(attributeName, attributeValue);
    }
  }
  /**
   * Returns an attribute value that belongs to the attribute name.
   *
   * @template {keyof KV & string} KEY
   *
   * @param {KEY} attributeName The attribute name that identifies the
   *                               queried value.
   * @return {KV[KEY]|undefined} The queried attribute value.
   *
   * @public
   */
  getAttribute(attributeName) {
    return (
      /** @type {any} */
      typeMapGet(this, attributeName)
    );
  }
  /**
   * Returns whether an attribute exists
   *
   * @param {string} attributeName The attribute name to check for existence.
   * @return {boolean} whether the attribute exists.
   *
   * @public
   */
  hasAttribute(attributeName) {
    return (
      /** @type {any} */
      typeMapHas(this, attributeName)
    );
  }
  /**
   * Returns all attribute name/value pairs in a JSON Object.
   *
   * @param {Snapshot} [snapshot]
   * @return {{ [Key in Extract<keyof KV,string>]?: KV[Key]}} A JSON Object that describes the attributes.
   *
   * @public
   */
  getAttributes(snapshot) {
    return (
      /** @type {any} */
      snapshot ? typeMapGetAllSnapshot(this, snapshot) : typeMapGetAll(this)
    );
  }
  /**
   * Creates a Dom Element that mirrors this YXmlElement.
   *
   * @param {Document} [_document=document] The document object (you must define
   *                                        this when calling this method in
   *                                        nodejs)
   * @param {Object<string, any>} [hooks={}] Optional property to customize how hooks
   *                                             are presented in the DOM
   * @param {any} [binding] You should not set this property. This is
   *                               used if DomBinding wants to create a
   *                               association to the created DOM type.
   * @return {Node} The {@link https://developer.mozilla.org/en-US/docs/Web/API/Element|Dom Element}
   *
   * @public
   */
  toDOM(_document = document, hooks = {}, binding) {
    const dom = _document.createElement(this.nodeName);
    const attrs = this.getAttributes();
    for (const key in attrs) {
      const value = attrs[key];
      if (typeof value === "string") {
        dom.setAttribute(key, value);
      }
    }
    typeListForEach(this, (yxml) => {
      dom.appendChild(yxml.toDOM(_document, hooks, binding));
    });
    if (binding !== void 0) {
      binding._createAssociation(dom, this);
    }
    return dom;
  }
  /**
   * Transform the properties of this type to binary and write it to an
   * BinaryEncoder.
   *
   * This is called when this Item is sent to a remote peer.
   *
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder The encoder to write data to.
   */
  _write(encoder) {
    encoder.writeTypeRef(YXmlElementRefID);
    encoder.writeKey(this.nodeName);
  }
};
var readYXmlElement = (decoder) => new YXmlElement(decoder.readKey());
var YXmlEvent = class extends YEvent {
  /**
   * @param {YXmlElement|YXmlText|YXmlFragment} target The target on which the event is created.
   * @param {Set<string|null>} subs The set of changed attributes. `null` is included if the
   *                   child list changed.
   * @param {Transaction} transaction The transaction instance with which the
   *                                  change was created.
   */
  constructor(target, subs, transaction) {
    super(target, transaction);
    this.childListChanged = false;
    this.attributesChanged = /* @__PURE__ */ new Set();
    subs.forEach((sub) => {
      if (sub === null) {
        this.childListChanged = true;
      } else {
        this.attributesChanged.add(sub);
      }
    });
  }
};
var YXmlHook = class _YXmlHook extends YMap {
  /**
   * @param {string} hookName nodeName of the Dom Node.
   */
  constructor(hookName) {
    super();
    this.hookName = hookName;
  }
  /**
   * Creates an Item with the same effect as this Item (without position effect)
   */
  _copy() {
    return new _YXmlHook(this.hookName);
  }
  /**
   * Makes a copy of this data type that can be included somewhere else.
   *
   * Note that the content is only readable _after_ it has been included somewhere in the Ydoc.
   *
   * @return {YXmlHook}
   */
  clone() {
    const el = new _YXmlHook(this.hookName);
    this.forEach((value, key) => {
      el.set(key, value);
    });
    return el;
  }
  /**
   * Creates a Dom Element that mirrors this YXmlElement.
   *
   * @param {Document} [_document=document] The document object (you must define
   *                                        this when calling this method in
   *                                        nodejs)
   * @param {Object.<string, any>} [hooks] Optional property to customize how hooks
   *                                             are presented in the DOM
   * @param {any} [binding] You should not set this property. This is
   *                               used if DomBinding wants to create a
   *                               association to the created DOM type
   * @return {Element} The {@link https://developer.mozilla.org/en-US/docs/Web/API/Element|Dom Element}
   *
   * @public
   */
  toDOM(_document = document, hooks = {}, binding) {
    const hook = hooks[this.hookName];
    let dom;
    if (hook !== void 0) {
      dom = hook.createDom(this);
    } else {
      dom = document.createElement(this.hookName);
    }
    dom.setAttribute("data-yjs-hook", this.hookName);
    if (binding !== void 0) {
      binding._createAssociation(dom, this);
    }
    return dom;
  }
  /**
   * Transform the properties of this type to binary and write it to an
   * BinaryEncoder.
   *
   * This is called when this Item is sent to a remote peer.
   *
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder The encoder to write data to.
   */
  _write(encoder) {
    encoder.writeTypeRef(YXmlHookRefID);
    encoder.writeKey(this.hookName);
  }
};
var readYXmlHook = (decoder) => new YXmlHook(decoder.readKey());
var YXmlText = class _YXmlText extends YText {
  /**
   * @type {YXmlElement|YXmlText|null}
   */
  get nextSibling() {
    const n = this._item ? this._item.next : null;
    return n ? (
      /** @type {YXmlElement|YXmlText} */
      /** @type {ContentType} */
      n.content.type
    ) : null;
  }
  /**
   * @type {YXmlElement|YXmlText|null}
   */
  get prevSibling() {
    const n = this._item ? this._item.prev : null;
    return n ? (
      /** @type {YXmlElement|YXmlText} */
      /** @type {ContentType} */
      n.content.type
    ) : null;
  }
  _copy() {
    return new _YXmlText();
  }
  /**
   * Makes a copy of this data type that can be included somewhere else.
   *
   * Note that the content is only readable _after_ it has been included somewhere in the Ydoc.
   *
   * @return {YXmlText}
   */
  clone() {
    const text2 = new _YXmlText();
    text2.applyDelta(this.toDelta());
    return text2;
  }
  /**
   * Creates a Dom Element that mirrors this YXmlText.
   *
   * @param {Document} [_document=document] The document object (you must define
   *                                        this when calling this method in
   *                                        nodejs)
   * @param {Object<string, any>} [hooks] Optional property to customize how hooks
   *                                             are presented in the DOM
   * @param {any} [binding] You should not set this property. This is
   *                               used if DomBinding wants to create a
   *                               association to the created DOM type.
   * @return {Text} The {@link https://developer.mozilla.org/en-US/docs/Web/API/Element|Dom Element}
   *
   * @public
   */
  toDOM(_document = document, hooks, binding) {
    const dom = _document.createTextNode(this.toString());
    if (binding !== void 0) {
      binding._createAssociation(dom, this);
    }
    return dom;
  }
  toString() {
    return this.toDelta().map((delta) => {
      const nestedNodes = [];
      for (const nodeName in delta.attributes) {
        const attrs = [];
        for (const key in delta.attributes[nodeName]) {
          attrs.push({ key, value: delta.attributes[nodeName][key] });
        }
        attrs.sort((a, b) => a.key < b.key ? -1 : 1);
        nestedNodes.push({ nodeName, attrs });
      }
      nestedNodes.sort((a, b) => a.nodeName < b.nodeName ? -1 : 1);
      let str = "";
      for (let i = 0; i < nestedNodes.length; i++) {
        const node = nestedNodes[i];
        str += `<${node.nodeName}`;
        for (let j = 0; j < node.attrs.length; j++) {
          const attr = node.attrs[j];
          str += ` ${attr.key}="${attr.value}"`;
        }
        str += ">";
      }
      str += delta.insert;
      for (let i = nestedNodes.length - 1; i >= 0; i--) {
        str += `</${nestedNodes[i].nodeName}>`;
      }
      return str;
    }).join("");
  }
  /**
   * @return {string}
   */
  toJSON() {
    return this.toString();
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   */
  _write(encoder) {
    encoder.writeTypeRef(YXmlTextRefID);
  }
};
var readYXmlText = (decoder) => new YXmlText();
var AbstractStruct = class {
  /**
   * @param {ID} id
   * @param {number} length
   */
  constructor(id2, length2) {
    this.id = id2;
    this.length = length2;
  }
  /**
   * @type {boolean}
   */
  get deleted() {
    throw methodUnimplemented();
  }
  /**
   * Merge this struct with the item to the right.
   * This method is already assuming that `this.id.clock + this.length === this.id.clock`.
   * Also this method does *not* remove right from StructStore!
   * @param {AbstractStruct} right
   * @return {boolean} whether this merged with right
   */
  mergeWith(right) {
    return false;
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder The encoder to write data to.
   * @param {number} offset
   * @param {number} encodingRef
   */
  write(encoder, offset, encodingRef) {
    throw methodUnimplemented();
  }
  /**
   * @param {Transaction} transaction
   * @param {number} offset
   */
  integrate(transaction, offset) {
    throw methodUnimplemented();
  }
};
var structGCRefNumber = 0;
var GC = class extends AbstractStruct {
  get deleted() {
    return true;
  }
  delete() {
  }
  /**
   * @param {GC} right
   * @return {boolean}
   */
  mergeWith(right) {
    if (this.constructor !== right.constructor) {
      return false;
    }
    this.length += right.length;
    return true;
  }
  /**
   * @param {Transaction} transaction
   * @param {number} offset
   */
  integrate(transaction, offset) {
    if (offset > 0) {
      this.id.clock += offset;
      this.length -= offset;
    }
    addStruct(transaction.doc.store, this);
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    encoder.writeInfo(structGCRefNumber);
    encoder.writeLen(this.length - offset);
  }
  /**
   * @param {Transaction} transaction
   * @param {StructStore} store
   * @return {null | number}
   */
  getMissing(transaction, store) {
    return null;
  }
};
var ContentBinary = class _ContentBinary {
  /**
   * @param {Uint8Array} content
   */
  constructor(content) {
    this.content = content;
  }
  /**
   * @return {number}
   */
  getLength() {
    return 1;
  }
  /**
   * @return {Array<any>}
   */
  getContent() {
    return [this.content];
  }
  /**
   * @return {boolean}
   */
  isCountable() {
    return true;
  }
  /**
   * @return {ContentBinary}
   */
  copy() {
    return new _ContentBinary(this.content);
  }
  /**
   * @param {number} offset
   * @return {ContentBinary}
   */
  splice(offset) {
    throw methodUnimplemented();
  }
  /**
   * @param {ContentBinary} right
   * @return {boolean}
   */
  mergeWith(right) {
    return false;
  }
  /**
   * @param {Transaction} transaction
   * @param {Item} item
   */
  integrate(transaction, item) {
  }
  /**
   * @param {Transaction} transaction
   */
  delete(transaction) {
  }
  /**
   * @param {StructStore} store
   */
  gc(store) {
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    encoder.writeBuf(this.content);
  }
  /**
   * @return {number}
   */
  getRef() {
    return 3;
  }
};
var readContentBinary = (decoder) => new ContentBinary(decoder.readBuf());
var ContentDeleted = class _ContentDeleted {
  /**
   * @param {number} len
   */
  constructor(len) {
    this.len = len;
  }
  /**
   * @return {number}
   */
  getLength() {
    return this.len;
  }
  /**
   * @return {Array<any>}
   */
  getContent() {
    return [];
  }
  /**
   * @return {boolean}
   */
  isCountable() {
    return false;
  }
  /**
   * @return {ContentDeleted}
   */
  copy() {
    return new _ContentDeleted(this.len);
  }
  /**
   * @param {number} offset
   * @return {ContentDeleted}
   */
  splice(offset) {
    const right = new _ContentDeleted(this.len - offset);
    this.len = offset;
    return right;
  }
  /**
   * @param {ContentDeleted} right
   * @return {boolean}
   */
  mergeWith(right) {
    this.len += right.len;
    return true;
  }
  /**
   * @param {Transaction} transaction
   * @param {Item} item
   */
  integrate(transaction, item) {
    addToDeleteSet(transaction.deleteSet, item.id.client, item.id.clock, this.len);
    item.markDeleted();
  }
  /**
   * @param {Transaction} transaction
   */
  delete(transaction) {
  }
  /**
   * @param {StructStore} store
   */
  gc(store) {
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    encoder.writeLen(this.len - offset);
  }
  /**
   * @return {number}
   */
  getRef() {
    return 1;
  }
};
var readContentDeleted = (decoder) => new ContentDeleted(decoder.readLen());
var createDocFromOpts = (guid, opts) => new Doc({ guid, ...opts, shouldLoad: opts.shouldLoad || opts.autoLoad || false });
var ContentDoc = class _ContentDoc {
  /**
   * @param {Doc} doc
   */
  constructor(doc2) {
    if (doc2._item) {
      console.error("This document was already integrated as a sub-document. You should create a second instance instead with the same guid.");
    }
    this.doc = doc2;
    const opts = {};
    this.opts = opts;
    if (!doc2.gc) {
      opts.gc = false;
    }
    if (doc2.autoLoad) {
      opts.autoLoad = true;
    }
    if (doc2.meta !== null) {
      opts.meta = doc2.meta;
    }
  }
  /**
   * @return {number}
   */
  getLength() {
    return 1;
  }
  /**
   * @return {Array<any>}
   */
  getContent() {
    return [this.doc];
  }
  /**
   * @return {boolean}
   */
  isCountable() {
    return true;
  }
  /**
   * @return {ContentDoc}
   */
  copy() {
    return new _ContentDoc(createDocFromOpts(this.doc.guid, this.opts));
  }
  /**
   * @param {number} offset
   * @return {ContentDoc}
   */
  splice(offset) {
    throw methodUnimplemented();
  }
  /**
   * @param {ContentDoc} right
   * @return {boolean}
   */
  mergeWith(right) {
    return false;
  }
  /**
   * @param {Transaction} transaction
   * @param {Item} item
   */
  integrate(transaction, item) {
    this.doc._item = item;
    transaction.subdocsAdded.add(this.doc);
    if (this.doc.shouldLoad) {
      transaction.subdocsLoaded.add(this.doc);
    }
  }
  /**
   * @param {Transaction} transaction
   */
  delete(transaction) {
    if (transaction.subdocsAdded.has(this.doc)) {
      transaction.subdocsAdded.delete(this.doc);
    } else {
      transaction.subdocsRemoved.add(this.doc);
    }
  }
  /**
   * @param {StructStore} store
   */
  gc(store) {
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    encoder.writeString(this.doc.guid);
    encoder.writeAny(this.opts);
  }
  /**
   * @return {number}
   */
  getRef() {
    return 9;
  }
};
var readContentDoc = (decoder) => new ContentDoc(createDocFromOpts(decoder.readString(), decoder.readAny()));
var ContentEmbed = class _ContentEmbed {
  /**
   * @param {Object} embed
   */
  constructor(embed) {
    this.embed = embed;
  }
  /**
   * @return {number}
   */
  getLength() {
    return 1;
  }
  /**
   * @return {Array<any>}
   */
  getContent() {
    return [this.embed];
  }
  /**
   * @return {boolean}
   */
  isCountable() {
    return true;
  }
  /**
   * @return {ContentEmbed}
   */
  copy() {
    return new _ContentEmbed(this.embed);
  }
  /**
   * @param {number} offset
   * @return {ContentEmbed}
   */
  splice(offset) {
    throw methodUnimplemented();
  }
  /**
   * @param {ContentEmbed} right
   * @return {boolean}
   */
  mergeWith(right) {
    return false;
  }
  /**
   * @param {Transaction} transaction
   * @param {Item} item
   */
  integrate(transaction, item) {
  }
  /**
   * @param {Transaction} transaction
   */
  delete(transaction) {
  }
  /**
   * @param {StructStore} store
   */
  gc(store) {
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    encoder.writeJSON(this.embed);
  }
  /**
   * @return {number}
   */
  getRef() {
    return 5;
  }
};
var readContentEmbed = (decoder) => new ContentEmbed(decoder.readJSON());
var ContentFormat = class _ContentFormat {
  /**
   * @param {string} key
   * @param {Object} value
   */
  constructor(key, value) {
    this.key = key;
    this.value = value;
  }
  /**
   * @return {number}
   */
  getLength() {
    return 1;
  }
  /**
   * @return {Array<any>}
   */
  getContent() {
    return [];
  }
  /**
   * @return {boolean}
   */
  isCountable() {
    return false;
  }
  /**
   * @return {ContentFormat}
   */
  copy() {
    return new _ContentFormat(this.key, this.value);
  }
  /**
   * @param {number} _offset
   * @return {ContentFormat}
   */
  splice(_offset) {
    throw methodUnimplemented();
  }
  /**
   * @param {ContentFormat} _right
   * @return {boolean}
   */
  mergeWith(_right) {
    return false;
  }
  /**
   * @param {Transaction} _transaction
   * @param {Item} item
   */
  integrate(_transaction, item) {
    const p = (
      /** @type {YText} */
      item.parent
    );
    p._searchMarker = null;
    p._hasFormatting = true;
  }
  /**
   * @param {Transaction} transaction
   */
  delete(transaction) {
  }
  /**
   * @param {StructStore} store
   */
  gc(store) {
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    encoder.writeKey(this.key);
    encoder.writeJSON(this.value);
  }
  /**
   * @return {number}
   */
  getRef() {
    return 6;
  }
};
var readContentFormat = (decoder) => new ContentFormat(decoder.readKey(), decoder.readJSON());
var ContentJSON = class _ContentJSON {
  /**
   * @param {Array<any>} arr
   */
  constructor(arr) {
    this.arr = arr;
  }
  /**
   * @return {number}
   */
  getLength() {
    return this.arr.length;
  }
  /**
   * @return {Array<any>}
   */
  getContent() {
    return this.arr;
  }
  /**
   * @return {boolean}
   */
  isCountable() {
    return true;
  }
  /**
   * @return {ContentJSON}
   */
  copy() {
    return new _ContentJSON(this.arr);
  }
  /**
   * @param {number} offset
   * @return {ContentJSON}
   */
  splice(offset) {
    const right = new _ContentJSON(this.arr.slice(offset));
    this.arr = this.arr.slice(0, offset);
    return right;
  }
  /**
   * @param {ContentJSON} right
   * @return {boolean}
   */
  mergeWith(right) {
    this.arr = this.arr.concat(right.arr);
    return true;
  }
  /**
   * @param {Transaction} transaction
   * @param {Item} item
   */
  integrate(transaction, item) {
  }
  /**
   * @param {Transaction} transaction
   */
  delete(transaction) {
  }
  /**
   * @param {StructStore} store
   */
  gc(store) {
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    const len = this.arr.length;
    encoder.writeLen(len - offset);
    for (let i = offset; i < len; i++) {
      const c = this.arr[i];
      encoder.writeString(c === void 0 ? "undefined" : JSON.stringify(c));
    }
  }
  /**
   * @return {number}
   */
  getRef() {
    return 2;
  }
};
var readContentJSON = (decoder) => {
  const len = decoder.readLen();
  const cs = [];
  for (let i = 0; i < len; i++) {
    const c = decoder.readString();
    if (c === "undefined") {
      cs.push(void 0);
    } else {
      cs.push(JSON.parse(c));
    }
  }
  return new ContentJSON(cs);
};
var isDevMode = getVariable("node_env") === "development";
var ContentAny = class _ContentAny {
  /**
   * @param {Array<any>} arr
   */
  constructor(arr) {
    this.arr = arr;
    isDevMode && deepFreeze(arr);
  }
  /**
   * @return {number}
   */
  getLength() {
    return this.arr.length;
  }
  /**
   * @return {Array<any>}
   */
  getContent() {
    return this.arr;
  }
  /**
   * @return {boolean}
   */
  isCountable() {
    return true;
  }
  /**
   * @return {ContentAny}
   */
  copy() {
    return new _ContentAny(this.arr);
  }
  /**
   * @param {number} offset
   * @return {ContentAny}
   */
  splice(offset) {
    const right = new _ContentAny(this.arr.slice(offset));
    this.arr = this.arr.slice(0, offset);
    return right;
  }
  /**
   * @param {ContentAny} right
   * @return {boolean}
   */
  mergeWith(right) {
    this.arr = this.arr.concat(right.arr);
    return true;
  }
  /**
   * @param {Transaction} transaction
   * @param {Item} item
   */
  integrate(transaction, item) {
  }
  /**
   * @param {Transaction} transaction
   */
  delete(transaction) {
  }
  /**
   * @param {StructStore} store
   */
  gc(store) {
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    const len = this.arr.length;
    encoder.writeLen(len - offset);
    for (let i = offset; i < len; i++) {
      const c = this.arr[i];
      encoder.writeAny(c);
    }
  }
  /**
   * @return {number}
   */
  getRef() {
    return 8;
  }
};
var readContentAny = (decoder) => {
  const len = decoder.readLen();
  const cs = [];
  for (let i = 0; i < len; i++) {
    cs.push(decoder.readAny());
  }
  return new ContentAny(cs);
};
var ContentString = class _ContentString {
  /**
   * @param {string} str
   */
  constructor(str) {
    this.str = str;
  }
  /**
   * @return {number}
   */
  getLength() {
    return this.str.length;
  }
  /**
   * @return {Array<any>}
   */
  getContent() {
    return this.str.split("");
  }
  /**
   * @return {boolean}
   */
  isCountable() {
    return true;
  }
  /**
   * @return {ContentString}
   */
  copy() {
    return new _ContentString(this.str);
  }
  /**
   * @param {number} offset
   * @return {ContentString}
   */
  splice(offset) {
    const right = new _ContentString(this.str.slice(offset));
    this.str = this.str.slice(0, offset);
    const firstCharCode = this.str.charCodeAt(offset - 1);
    if (firstCharCode >= 55296 && firstCharCode <= 56319) {
      this.str = this.str.slice(0, offset - 1) + "\uFFFD";
      right.str = "\uFFFD" + right.str.slice(1);
    }
    return right;
  }
  /**
   * @param {ContentString} right
   * @return {boolean}
   */
  mergeWith(right) {
    this.str += right.str;
    return true;
  }
  /**
   * @param {Transaction} transaction
   * @param {Item} item
   */
  integrate(transaction, item) {
  }
  /**
   * @param {Transaction} transaction
   */
  delete(transaction) {
  }
  /**
   * @param {StructStore} store
   */
  gc(store) {
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    encoder.writeString(offset === 0 ? this.str : this.str.slice(offset));
  }
  /**
   * @return {number}
   */
  getRef() {
    return 4;
  }
};
var readContentString = (decoder) => new ContentString(decoder.readString());
var typeRefs = [
  readYArray,
  readYMap,
  readYText,
  readYXmlElement,
  readYXmlFragment,
  readYXmlHook,
  readYXmlText
];
var YArrayRefID = 0;
var YMapRefID = 1;
var YTextRefID = 2;
var YXmlElementRefID = 3;
var YXmlFragmentRefID = 4;
var YXmlHookRefID = 5;
var YXmlTextRefID = 6;
var ContentType = class _ContentType {
  /**
   * @param {AbstractType<any>} type
   */
  constructor(type) {
    this.type = type;
  }
  /**
   * @return {number}
   */
  getLength() {
    return 1;
  }
  /**
   * @return {Array<any>}
   */
  getContent() {
    return [this.type];
  }
  /**
   * @return {boolean}
   */
  isCountable() {
    return true;
  }
  /**
   * @return {ContentType}
   */
  copy() {
    return new _ContentType(this.type._copy());
  }
  /**
   * @param {number} offset
   * @return {ContentType}
   */
  splice(offset) {
    throw methodUnimplemented();
  }
  /**
   * @param {ContentType} right
   * @return {boolean}
   */
  mergeWith(right) {
    return false;
  }
  /**
   * @param {Transaction} transaction
   * @param {Item} item
   */
  integrate(transaction, item) {
    this.type._integrate(transaction.doc, item);
  }
  /**
   * @param {Transaction} transaction
   */
  delete(transaction) {
    let item = this.type._start;
    while (item !== null) {
      if (!item.deleted) {
        item.delete(transaction);
      } else if (item.id.clock < (transaction.beforeState.get(item.id.client) || 0)) {
        transaction._mergeStructs.push(item);
      }
      item = item.right;
    }
    this.type._map.forEach((item2) => {
      if (!item2.deleted) {
        item2.delete(transaction);
      } else if (item2.id.clock < (transaction.beforeState.get(item2.id.client) || 0)) {
        transaction._mergeStructs.push(item2);
      }
    });
    transaction.changed.delete(this.type);
  }
  /**
   * @param {StructStore} store
   */
  gc(store) {
    let item = this.type._start;
    while (item !== null) {
      item.gc(store, true);
      item = item.right;
    }
    this.type._start = null;
    this.type._map.forEach(
      /** @param {Item | null} item */
      (item2) => {
        while (item2 !== null) {
          item2.gc(store, true);
          item2 = item2.left;
        }
      }
    );
    this.type._map = /* @__PURE__ */ new Map();
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    this.type._write(encoder);
  }
  /**
   * @return {number}
   */
  getRef() {
    return 7;
  }
};
var readContentType = (decoder) => new ContentType(typeRefs[decoder.readTypeRef()](decoder));
var followRedone = (store, id2) => {
  let nextID = id2;
  let diff3 = 0;
  let item;
  do {
    if (diff3 > 0) {
      nextID = createID(nextID.client, nextID.clock + diff3);
    }
    item = getItem(store, nextID);
    diff3 = nextID.clock - item.id.clock;
    nextID = item.redone;
  } while (nextID !== null && item instanceof Item);
  return {
    item,
    diff: diff3
  };
};
var keepItem = (item, keep) => {
  while (item !== null && item.keep !== keep) {
    item.keep = keep;
    item = /** @type {AbstractType<any>} */
    item.parent._item;
  }
};
var splitItem = (transaction, leftItem, diff3) => {
  const { client, clock } = leftItem.id;
  const rightItem = new Item(
    createID(client, clock + diff3),
    leftItem,
    createID(client, clock + diff3 - 1),
    leftItem.right,
    leftItem.rightOrigin,
    leftItem.parent,
    leftItem.parentSub,
    leftItem.content.splice(diff3)
  );
  if (leftItem.deleted) {
    rightItem.markDeleted();
  }
  if (leftItem.keep) {
    rightItem.keep = true;
  }
  if (leftItem.redone !== null) {
    rightItem.redone = createID(leftItem.redone.client, leftItem.redone.clock + diff3);
  }
  leftItem.right = rightItem;
  if (rightItem.right !== null) {
    rightItem.right.left = rightItem;
  }
  transaction._mergeStructs.push(rightItem);
  if (rightItem.parentSub !== null && rightItem.right === null) {
    rightItem.parent._map.set(rightItem.parentSub, rightItem);
  }
  leftItem.length = diff3;
  return rightItem;
};
var isDeletedByUndoStack = (stack, id2) => some(
  stack,
  /** @param {StackItem} s */
  (s) => isDeleted(s.deletions, id2)
);
var redoItem = (transaction, item, redoitems, itemsToDelete, ignoreRemoteMapChanges, um) => {
  const doc2 = transaction.doc;
  const store = doc2.store;
  const ownClientID = doc2.clientID;
  const redone = item.redone;
  if (redone !== null) {
    return getItemCleanStart(transaction, redone);
  }
  let parentItem = (
    /** @type {AbstractType<any>} */
    item.parent._item
  );
  let left = null;
  let right;
  if (parentItem !== null && parentItem.deleted === true) {
    if (parentItem.redone === null && (!redoitems.has(parentItem) || redoItem(transaction, parentItem, redoitems, itemsToDelete, ignoreRemoteMapChanges, um) === null)) {
      return null;
    }
    while (parentItem.redone !== null) {
      parentItem = getItemCleanStart(transaction, parentItem.redone);
    }
  }
  const parentType = parentItem === null ? (
    /** @type {AbstractType<any>} */
    item.parent
  ) : (
    /** @type {ContentType} */
    parentItem.content.type
  );
  if (item.parentSub === null) {
    left = item.left;
    right = item;
    while (left !== null) {
      let leftTrace = left;
      while (leftTrace !== null && /** @type {AbstractType<any>} */
      leftTrace.parent._item !== parentItem) {
        leftTrace = leftTrace.redone === null ? null : getItemCleanStart(transaction, leftTrace.redone);
      }
      if (leftTrace !== null && /** @type {AbstractType<any>} */
      leftTrace.parent._item === parentItem) {
        left = leftTrace;
        break;
      }
      left = left.left;
    }
    while (right !== null) {
      let rightTrace = right;
      while (rightTrace !== null && /** @type {AbstractType<any>} */
      rightTrace.parent._item !== parentItem) {
        rightTrace = rightTrace.redone === null ? null : getItemCleanStart(transaction, rightTrace.redone);
      }
      if (rightTrace !== null && /** @type {AbstractType<any>} */
      rightTrace.parent._item === parentItem) {
        right = rightTrace;
        break;
      }
      right = right.right;
    }
  } else {
    right = null;
    if (item.right && !ignoreRemoteMapChanges) {
      left = item;
      while (left !== null && left.right !== null && (left.right.redone || isDeleted(itemsToDelete, left.right.id) || isDeletedByUndoStack(um.undoStack, left.right.id) || isDeletedByUndoStack(um.redoStack, left.right.id))) {
        left = left.right;
        while (left.redone)
          left = getItemCleanStart(transaction, left.redone);
      }
      if (left && left.right !== null) {
        return null;
      }
    } else {
      left = parentType._map.get(item.parentSub) || null;
    }
    if (left !== null && /** @type {AbstractType<any>} */
    left.parent._item !== parentItem) {
      left = parentType._map.get(item.parentSub) || null;
    }
  }
  const nextClock = getState(store, ownClientID);
  const nextId = createID(ownClientID, nextClock);
  const redoneItem = new Item(
    nextId,
    left,
    left && left.lastId,
    right,
    right && right.id,
    parentType,
    item.parentSub,
    item.content.copy()
  );
  item.redone = nextId;
  keepItem(redoneItem, true);
  redoneItem.integrate(transaction, 0);
  return redoneItem;
};
var Item = class _Item extends AbstractStruct {
  /**
   * @param {ID} id
   * @param {Item | null} left
   * @param {ID | null} origin
   * @param {Item | null} right
   * @param {ID | null} rightOrigin
   * @param {AbstractType<any>|ID|null} parent Is a type if integrated, is null if it is possible to copy parent from left or right, is ID before integration to search for it.
   * @param {string | null} parentSub
   * @param {AbstractContent} content
   */
  constructor(id2, left, origin, right, rightOrigin, parent, parentSub, content) {
    super(id2, content.getLength());
    this.origin = origin;
    this.left = left;
    this.right = right;
    this.rightOrigin = rightOrigin;
    this.parent = parent;
    this.parentSub = parentSub;
    this.redone = null;
    this.content = content;
    this.info = this.content.isCountable() ? BIT2 : 0;
  }
  /**
   * This is used to mark the item as an indexed fast-search marker
   *
   * @type {boolean}
   */
  set marker(isMarked) {
    if ((this.info & BIT4) > 0 !== isMarked) {
      this.info ^= BIT4;
    }
  }
  get marker() {
    return (this.info & BIT4) > 0;
  }
  /**
   * If true, do not garbage collect this Item.
   */
  get keep() {
    return (this.info & BIT1) > 0;
  }
  set keep(doKeep) {
    if (this.keep !== doKeep) {
      this.info ^= BIT1;
    }
  }
  get countable() {
    return (this.info & BIT2) > 0;
  }
  /**
   * Whether this item was deleted or not.
   * @type {Boolean}
   */
  get deleted() {
    return (this.info & BIT3) > 0;
  }
  set deleted(doDelete) {
    if (this.deleted !== doDelete) {
      this.info ^= BIT3;
    }
  }
  markDeleted() {
    this.info |= BIT3;
  }
  /**
   * Return the creator clientID of the missing op or define missing items and return null.
   *
   * @param {Transaction} transaction
   * @param {StructStore} store
   * @return {null | number}
   */
  getMissing(transaction, store) {
    if (this.origin && this.origin.client !== this.id.client && this.origin.clock >= getState(store, this.origin.client)) {
      return this.origin.client;
    }
    if (this.rightOrigin && this.rightOrigin.client !== this.id.client && this.rightOrigin.clock >= getState(store, this.rightOrigin.client)) {
      return this.rightOrigin.client;
    }
    if (this.parent && this.parent.constructor === ID && this.id.client !== this.parent.client && this.parent.clock >= getState(store, this.parent.client)) {
      return this.parent.client;
    }
    if (this.origin) {
      this.left = getItemCleanEnd(transaction, store, this.origin);
      this.origin = this.left.lastId;
    }
    if (this.rightOrigin) {
      this.right = getItemCleanStart(transaction, this.rightOrigin);
      this.rightOrigin = this.right.id;
    }
    if (this.left && this.left.constructor === GC || this.right && this.right.constructor === GC) {
      this.parent = null;
    } else if (!this.parent) {
      if (this.left && this.left.constructor === _Item) {
        this.parent = this.left.parent;
        this.parentSub = this.left.parentSub;
      } else if (this.right && this.right.constructor === _Item) {
        this.parent = this.right.parent;
        this.parentSub = this.right.parentSub;
      }
    } else if (this.parent.constructor === ID) {
      const parentItem = getItem(store, this.parent);
      if (parentItem.constructor === GC) {
        this.parent = null;
      } else {
        this.parent = /** @type {ContentType} */
        parentItem.content.type;
      }
    }
    return null;
  }
  /**
   * @param {Transaction} transaction
   * @param {number} offset
   */
  integrate(transaction, offset) {
    if (offset > 0) {
      this.id.clock += offset;
      this.left = getItemCleanEnd(transaction, transaction.doc.store, createID(this.id.client, this.id.clock - 1));
      this.origin = this.left.lastId;
      this.content = this.content.splice(offset);
      this.length -= offset;
    }
    if (this.parent) {
      if (!this.left && (!this.right || this.right.left !== null) || this.left && this.left.right !== this.right) {
        let left = this.left;
        let o;
        if (left !== null) {
          o = left.right;
        } else if (this.parentSub !== null) {
          o = /** @type {AbstractType<any>} */
          this.parent._map.get(this.parentSub) || null;
          while (o !== null && o.left !== null) {
            o = o.left;
          }
        } else {
          o = /** @type {AbstractType<any>} */
          this.parent._start;
        }
        const conflictingItems = /* @__PURE__ */ new Set();
        const itemsBeforeOrigin = /* @__PURE__ */ new Set();
        while (o !== null && o !== this.right) {
          itemsBeforeOrigin.add(o);
          conflictingItems.add(o);
          if (compareIDs(this.origin, o.origin)) {
            if (o.id.client < this.id.client) {
              left = o;
              conflictingItems.clear();
            } else if (compareIDs(this.rightOrigin, o.rightOrigin)) {
              break;
            }
          } else if (o.origin !== null && itemsBeforeOrigin.has(getItem(transaction.doc.store, o.origin))) {
            if (!conflictingItems.has(getItem(transaction.doc.store, o.origin))) {
              left = o;
              conflictingItems.clear();
            }
          } else {
            break;
          }
          o = o.right;
        }
        this.left = left;
      }
      if (this.left !== null) {
        const right = this.left.right;
        this.right = right;
        this.left.right = this;
      } else {
        let r;
        if (this.parentSub !== null) {
          r = /** @type {AbstractType<any>} */
          this.parent._map.get(this.parentSub) || null;
          while (r !== null && r.left !== null) {
            r = r.left;
          }
        } else {
          r = /** @type {AbstractType<any>} */
          this.parent._start;
          this.parent._start = this;
        }
        this.right = r;
      }
      if (this.right !== null) {
        this.right.left = this;
      } else if (this.parentSub !== null) {
        this.parent._map.set(this.parentSub, this);
        if (this.left !== null) {
          this.left.delete(transaction);
        }
      }
      if (this.parentSub === null && this.countable && !this.deleted) {
        this.parent._length += this.length;
      }
      addStruct(transaction.doc.store, this);
      this.content.integrate(transaction, this);
      addChangedTypeToTransaction(
        transaction,
        /** @type {AbstractType<any>} */
        this.parent,
        this.parentSub
      );
      if (
        /** @type {AbstractType<any>} */
        this.parent._item !== null && /** @type {AbstractType<any>} */
        this.parent._item.deleted || this.parentSub !== null && this.right !== null
      ) {
        this.delete(transaction);
      }
    } else {
      new GC(this.id, this.length).integrate(transaction, 0);
    }
  }
  /**
   * Returns the next non-deleted item
   */
  get next() {
    let n = this.right;
    while (n !== null && n.deleted) {
      n = n.right;
    }
    return n;
  }
  /**
   * Returns the previous non-deleted item
   */
  get prev() {
    let n = this.left;
    while (n !== null && n.deleted) {
      n = n.left;
    }
    return n;
  }
  /**
   * Computes the last content address of this Item.
   */
  get lastId() {
    return this.length === 1 ? this.id : createID(this.id.client, this.id.clock + this.length - 1);
  }
  /**
   * Try to merge two items
   *
   * @param {Item} right
   * @return {boolean}
   */
  mergeWith(right) {
    if (this.constructor === right.constructor && compareIDs(right.origin, this.lastId) && this.right === right && compareIDs(this.rightOrigin, right.rightOrigin) && this.id.client === right.id.client && this.id.clock + this.length === right.id.clock && this.deleted === right.deleted && this.redone === null && right.redone === null && this.content.constructor === right.content.constructor && this.content.mergeWith(right.content)) {
      const searchMarker = (
        /** @type {AbstractType<any>} */
        this.parent._searchMarker
      );
      if (searchMarker) {
        searchMarker.forEach((marker) => {
          if (marker.p === right) {
            marker.p = this;
            if (!this.deleted && this.countable) {
              marker.index -= this.length;
            }
          }
        });
      }
      if (right.keep) {
        this.keep = true;
      }
      this.right = right.right;
      if (this.right !== null) {
        this.right.left = this;
      }
      this.length += right.length;
      return true;
    }
    return false;
  }
  /**
   * Mark this Item as deleted.
   *
   * @param {Transaction} transaction
   */
  delete(transaction) {
    if (!this.deleted) {
      const parent = (
        /** @type {AbstractType<any>} */
        this.parent
      );
      if (this.countable && this.parentSub === null) {
        parent._length -= this.length;
      }
      this.markDeleted();
      addToDeleteSet(transaction.deleteSet, this.id.client, this.id.clock, this.length);
      addChangedTypeToTransaction(transaction, parent, this.parentSub);
      this.content.delete(transaction);
    }
  }
  /**
   * @param {StructStore} store
   * @param {boolean} parentGCd
   */
  gc(store, parentGCd) {
    if (!this.deleted) {
      throw unexpectedCase();
    }
    this.content.gc(store);
    if (parentGCd) {
      replaceStruct(store, this, new GC(this.id, this.length));
    } else {
      this.content = new ContentDeleted(this.length);
    }
  }
  /**
   * Transform the properties of this type to binary and write it to an
   * BinaryEncoder.
   *
   * This is called when this Item is sent to a remote peer.
   *
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder The encoder to write data to.
   * @param {number} offset
   */
  write(encoder, offset) {
    const origin = offset > 0 ? createID(this.id.client, this.id.clock + offset - 1) : this.origin;
    const rightOrigin = this.rightOrigin;
    const parentSub = this.parentSub;
    const info = this.content.getRef() & BITS5 | (origin === null ? 0 : BIT8) | // origin is defined
    (rightOrigin === null ? 0 : BIT7) | // right origin is defined
    (parentSub === null ? 0 : BIT6);
    encoder.writeInfo(info);
    if (origin !== null) {
      encoder.writeLeftID(origin);
    }
    if (rightOrigin !== null) {
      encoder.writeRightID(rightOrigin);
    }
    if (origin === null && rightOrigin === null) {
      const parent = (
        /** @type {AbstractType<any>} */
        this.parent
      );
      if (parent._item !== void 0) {
        const parentItem = parent._item;
        if (parentItem === null) {
          const ykey = findRootTypeKey(parent);
          encoder.writeParentInfo(true);
          encoder.writeString(ykey);
        } else {
          encoder.writeParentInfo(false);
          encoder.writeLeftID(parentItem.id);
        }
      } else if (parent.constructor === String) {
        encoder.writeParentInfo(true);
        encoder.writeString(parent);
      } else if (parent.constructor === ID) {
        encoder.writeParentInfo(false);
        encoder.writeLeftID(parent);
      } else {
        unexpectedCase();
      }
      if (parentSub !== null) {
        encoder.writeString(parentSub);
      }
    }
    this.content.write(encoder, offset);
  }
};
var readItemContent = (decoder, info) => contentRefs[info & BITS5](decoder);
var contentRefs = [
  () => {
    unexpectedCase();
  },
  // GC is not ItemContent
  readContentDeleted,
  // 1
  readContentJSON,
  // 2
  readContentBinary,
  // 3
  readContentString,
  // 4
  readContentEmbed,
  // 5
  readContentFormat,
  // 6
  readContentType,
  // 7
  readContentAny,
  // 8
  readContentDoc,
  // 9
  () => {
    unexpectedCase();
  }
  // 10 - Skip is not ItemContent
];
var structSkipRefNumber = 10;
var Skip = class extends AbstractStruct {
  get deleted() {
    return true;
  }
  delete() {
  }
  /**
   * @param {Skip} right
   * @return {boolean}
   */
  mergeWith(right) {
    if (this.constructor !== right.constructor) {
      return false;
    }
    this.length += right.length;
    return true;
  }
  /**
   * @param {Transaction} transaction
   * @param {number} offset
   */
  integrate(transaction, offset) {
    unexpectedCase();
  }
  /**
   * @param {UpdateEncoderV1 | UpdateEncoderV2} encoder
   * @param {number} offset
   */
  write(encoder, offset) {
    encoder.writeInfo(structSkipRefNumber);
    writeVarUint(encoder.restEncoder, this.length - offset);
  }
  /**
   * @param {Transaction} transaction
   * @param {StructStore} store
   * @return {null | number}
   */
  getMissing(transaction, store) {
    return null;
  }
};
var glo = (
  /** @type {any} */
  typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {}
);
var importIdentifier = "__ $YJS$ __";
if (glo[importIdentifier] === true) {
  console.error("Yjs was already imported. This breaks constructor checks and will lead to issues! - https://github.com/yjs/yjs/issues/438");
}
glo[importIdentifier] = true;

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/lib0/indexeddb.js
var rtop = (request) => create4((resolve, reject) => {
  request.onerror = (event) => reject(new Error(event.target.error));
  request.onsuccess = (event) => resolve(event.target.result);
});
var openDB = (name, initDB) => create4((resolve, reject) => {
  const request = indexedDB.open(name);
  request.onupgradeneeded = (event) => initDB(event.target.result);
  request.onerror = (event) => reject(create3(event.target.error));
  request.onsuccess = (event) => {
    const db = event.target.result;
    db.onversionchange = () => {
      db.close();
    };
    resolve(db);
  };
});
var deleteDB = (name) => rtop(indexedDB.deleteDatabase(name));
var createStores = (db, definitions) => definitions.forEach(
  (d) => (
    // @ts-ignore
    db.createObjectStore.apply(db, d)
  )
);
var transact2 = (db, stores, access = "readwrite") => {
  const transaction = db.transaction(stores, access);
  return stores.map((store) => getStore(transaction, store));
};
var count = (store, range) => rtop(store.count(range));
var get = (store, key) => rtop(store.get(key));
var del = (store, key) => rtop(store.delete(key));
var put = (store, item, key) => rtop(store.put(item, key));
var addAutoKey = (store, item) => rtop(store.add(item));
var getAll = (store, range, limit) => rtop(store.getAll(range, limit));
var queryFirst = (store, query, direction) => {
  let first = null;
  return iterateKeys(store, query, (key) => {
    first = key;
    return false;
  }, direction).then(() => first);
};
var getLastKey = (store, range = null) => queryFirst(store, range, "prev");
var iterateOnRequest = (request, f) => create4((resolve, reject) => {
  request.onerror = reject;
  request.onsuccess = async (event) => {
    const cursor = event.target.result;
    if (cursor === null || await f(cursor) === false) {
      return resolve();
    }
    cursor.continue();
  };
});
var iterateKeys = (store, keyrange, f, direction = "next") => iterateOnRequest(store.openKeyCursor(keyrange, direction), (cursor) => f(cursor.key));
var getStore = (t, store) => t.objectStore(store);
var createIDBKeyRangeUpperBound = (upper, upperOpen) => IDBKeyRange.upperBound(upper, upperOpen);
var createIDBKeyRangeLowerBound = (lower, lowerOpen) => IDBKeyRange.lowerBound(lower, lowerOpen);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/y-indexeddb/src/y-indexeddb.js
var customStoreName = "custom";
var updatesStoreName = "updates";
var PREFERRED_TRIM_SIZE = 500;
var fetchUpdates = (idbPersistence, beforeApplyUpdatesCallback = () => {
}, afterApplyUpdatesCallback = () => {
}) => {
  const [updatesStore] = transact2(
    /** @type {IDBDatabase} */
    idbPersistence.db,
    [updatesStoreName]
  );
  return getAll(updatesStore, createIDBKeyRangeLowerBound(idbPersistence._dbref, false)).then((updates) => {
    if (!idbPersistence._destroyed) {
      beforeApplyUpdatesCallback(updatesStore);
      transact(idbPersistence.doc, () => {
        updates.forEach((val) => applyUpdate(idbPersistence.doc, val));
      }, idbPersistence, false);
      afterApplyUpdatesCallback(updatesStore);
    }
  }).then(() => getLastKey(updatesStore).then((lastKey) => {
    idbPersistence._dbref = lastKey + 1;
  })).then(() => count(updatesStore).then((cnt) => {
    idbPersistence._dbsize = cnt;
  })).then(() => updatesStore);
};
var storeState = (idbPersistence, forceStore = true) => fetchUpdates(idbPersistence).then((updatesStore) => {
  if (forceStore || idbPersistence._dbsize >= PREFERRED_TRIM_SIZE) {
    addAutoKey(updatesStore, encodeStateAsUpdate(idbPersistence.doc)).then(() => del(updatesStore, createIDBKeyRangeUpperBound(idbPersistence._dbref, true))).then(() => count(updatesStore).then((cnt) => {
      idbPersistence._dbsize = cnt;
    }));
  }
});
var IndexeddbPersistence = class extends Observable {
  /**
   * @param {string} name
   * @param {Y.Doc} doc
   */
  constructor(name, doc2) {
    super();
    this.doc = doc2;
    this.name = name;
    this._dbref = 0;
    this._dbsize = 0;
    this._destroyed = false;
    this.db = null;
    this.synced = false;
    this._db = openDB(
      name,
      (db) => createStores(db, [
        ["updates", { autoIncrement: true }],
        ["custom"]
      ])
    );
    this.whenSynced = create4((resolve) => this.on("synced", () => resolve(this)));
    this._db.then((db) => {
      this.db = db;
      const beforeApplyUpdatesCallback = (updatesStore) => addAutoKey(updatesStore, encodeStateAsUpdate(doc2));
      const afterApplyUpdatesCallback = () => {
        if (this._destroyed)
          return this;
        this.synced = true;
        this.emit("synced", [this]);
      };
      fetchUpdates(this, beforeApplyUpdatesCallback, afterApplyUpdatesCallback);
    });
    this._storeTimeout = 1e3;
    this._storeTimeoutId = null;
    this._storeUpdate = (update, origin) => {
      if (this.db && origin !== this) {
        const [updatesStore] = transact2(
          /** @type {IDBDatabase} */
          this.db,
          [updatesStoreName]
        );
        addAutoKey(updatesStore, update);
        if (++this._dbsize >= PREFERRED_TRIM_SIZE) {
          if (this._storeTimeoutId !== null) {
            clearTimeout(this._storeTimeoutId);
          }
          this._storeTimeoutId = setTimeout(() => {
            storeState(this, false);
            this._storeTimeoutId = null;
          }, this._storeTimeout);
        }
      }
    };
    doc2.on("update", this._storeUpdate);
    this.destroy = this.destroy.bind(this);
    doc2.on("destroy", this.destroy);
  }
  destroy() {
    if (this._storeTimeoutId) {
      clearTimeout(this._storeTimeoutId);
    }
    this.doc.off("update", this._storeUpdate);
    this.doc.off("destroy", this.destroy);
    this._destroyed = true;
    return this._db.then((db) => {
      db.close();
    });
  }
  /**
   * Destroys this instance and removes all data from indexeddb.
   *
   * @return {Promise<void>}
   */
  clearData() {
    return this.destroy().then(() => {
      deleteDB(this.name);
    });
  }
  /**
   * @param {String | number | ArrayBuffer | Date} key
   * @return {Promise<String | number | ArrayBuffer | Date | any>}
   */
  get(key) {
    return this._db.then((db) => {
      const [custom] = transact2(db, [customStoreName], "readonly");
      return get(custom, key);
    });
  }
  /**
   * @param {String | number | ArrayBuffer | Date} key
   * @param {String | number | ArrayBuffer | Date} value
   * @return {Promise<String | number | ArrayBuffer | Date>}
   */
  set(key, value) {
    return this._db.then((db) => {
      const [custom] = transact2(db, [customStoreName]);
      return put(custom, value, key);
    });
  }
  /**
   * @param {String | number | ArrayBuffer | Date} key
   * @return {Promise<undefined>}
   */
  del(key) {
    return this._db.then((db) => {
      const [custom] = transact2(db, [customStoreName]);
      return del(custom, key);
    });
  }
};

// src/live.ts
var import_state2 = require("@codemirror/state");
var import_view2 = require("@codemirror/view");

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/y-codemirror.next/src/index.js
var cmView4 = __toESM(require("@codemirror/view"), 1);
var cmState4 = __toESM(require("@codemirror/state"), 1);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/y-codemirror.next/src/y-range.js
var YRange = class _YRange {
  /**
   * @param {Y.RelativePosition} yanchor
   * @param {Y.RelativePosition} yhead
   */
  constructor(yanchor, yhead) {
    this.yanchor = yanchor;
    this.yhead = yhead;
  }
  /**
   * @returns {any}
   */
  toJSON() {
    return {
      yanchor: relativePositionToJSON(this.yanchor),
      yhead: relativePositionToJSON(this.yhead)
    };
  }
  /**
   * @param {any} json
   * @return {YRange}
   */
  static fromJSON(json) {
    return new _YRange(createRelativePositionFromJSON(json.yanchor), createRelativePositionFromJSON(json.yhead));
  }
};

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/y-codemirror.next/src/y-sync.js
var cmState = __toESM(require("@codemirror/state"), 1);
var cmView = __toESM(require("@codemirror/view"), 1);
var YSyncConfig = class {
  constructor(ytext, awareness) {
    this.ytext = ytext;
    this.awareness = awareness;
  }
  /**
   * Helper function to transform an absolute index position to a Yjs-based relative position
   * (https://docs.yjs.dev/api/relative-positions).
   *
   * A relative position can be transformed back to an absolute position even after the document has changed. The position is
   * automatically adapted. This does not require any position transformations. Relative positions are computed based on
   * the internal Yjs document model. Peers that share content through Yjs are guaranteed that their positions will always
   * synced up when using relatve positions.
   *
   * ```js
   * import { ySyncFacet } from 'y-codemirror'
   *
   * ..
   * const ysync = view.state.facet(ySyncFacet)
   * // transform an absolute index position to a ypos
   * const ypos = ysync.getYPos(3)
   * // transform the ypos back to an absolute position
   * ysync.fromYPos(ypos) // => 3
   * ```
   *
   * It cannot be guaranteed that absolute index positions can be synced up between peers.
   * This might lead to undesired behavior when implementing features that require that all peers see the
   * same marked range (e.g. a comment plugin).
   *
   * @param {number} pos
   * @param {number} [assoc]
   */
  toYPos(pos, assoc = 0) {
    return createRelativePositionFromTypeIndex(this.ytext, pos, assoc);
  }
  /**
   * @param {Y.RelativePosition | Object} rpos
   */
  fromYPos(rpos) {
    const pos = createAbsolutePositionFromRelativePosition(createRelativePositionFromJSON(rpos), this.ytext.doc);
    if (pos == null || pos.type !== this.ytext) {
      throw new Error("[y-codemirror] The position you want to retrieve was created by a different document");
    }
    return {
      pos: pos.index,
      assoc: pos.assoc
    };
  }
  /**
   * @param {cmState.SelectionRange} range
   * @return {YRange}
   */
  toYRange(range) {
    const assoc = range.assoc;
    const yanchor = this.toYPos(range.anchor, assoc);
    const yhead = this.toYPos(range.head, assoc);
    return new YRange(yanchor, yhead);
  }
  /**
   * @param {YRange} yrange
   */
  fromYRange(yrange) {
    const anchor = this.fromYPos(yrange.yanchor);
    const head = this.fromYPos(yrange.yhead);
    if (anchor.pos === head.pos) {
      return cmState.EditorSelection.cursor(head.pos, head.assoc);
    }
    return cmState.EditorSelection.range(anchor.pos, head.pos);
  }
};
var ySyncFacet = cmState.Facet.define({
  combine(inputs) {
    return inputs[inputs.length - 1];
  }
});
var ySyncAnnotation = cmState.Annotation.define();
var YSyncPluginValue = class {
  /**
   * @param {cmView.EditorView} view
   */
  constructor(view) {
    this.view = view;
    this.conf = view.state.facet(ySyncFacet);
    this._observer = (event, tr) => {
      if (tr.origin !== this.conf) {
        const delta = event.delta;
        const changes = [];
        let pos = 0;
        for (let i = 0; i < delta.length; i++) {
          const d = delta[i];
          if (d.insert != null) {
            changes.push({ from: pos, to: pos, insert: d.insert });
          } else if (d.delete != null) {
            changes.push({ from: pos, to: pos + d.delete, insert: "" });
            pos += d.delete;
          } else {
            pos += d.retain;
          }
        }
        view.dispatch({ changes, annotations: [ySyncAnnotation.of(this.conf)] });
      }
    };
    this._ytext = this.conf.ytext;
    this._ytext.observe(this._observer);
  }
  /**
   * @param {cmView.ViewUpdate} update
   */
  update(update) {
    if (!update.docChanged || update.transactions.length > 0 && update.transactions[0].annotation(ySyncAnnotation) === this.conf) {
      return;
    }
    const ytext = this.conf.ytext;
    ytext.doc.transact(() => {
      let adj = 0;
      update.changes.iterChanges((fromA, toA, fromB, toB, insert) => {
        const insertText2 = insert.sliceString(0, insert.length, "\n");
        if (fromA !== toA) {
          ytext.delete(fromA + adj, toA - fromA);
        }
        if (insertText2.length > 0) {
          ytext.insert(fromA + adj, insertText2);
        }
        adj += insertText2.length - (toA - fromA);
      });
    }, this.conf);
  }
  destroy() {
    this._ytext.unobserve(this._observer);
  }
};
var ySync = cmView.ViewPlugin.fromClass(YSyncPluginValue);

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/y-codemirror.next/src/y-remote-selections.js
var cmView2 = __toESM(require("@codemirror/view"), 1);
var cmState2 = __toESM(require("@codemirror/state"), 1);
var yRemoteSelectionsTheme = cmView2.EditorView.baseTheme({
  ".cm-ySelection": {},
  ".cm-yLineSelection": {
    padding: 0,
    margin: "0px 2px 0px 4px"
  },
  ".cm-ySelectionCaret": {
    position: "relative",
    borderLeft: "1px solid black",
    borderRight: "1px solid black",
    marginLeft: "-1px",
    marginRight: "-1px",
    boxSizing: "border-box",
    display: "inline"
  },
  ".cm-ySelectionCaretDot": {
    borderRadius: "50%",
    position: "absolute",
    width: ".4em",
    height: ".4em",
    top: "-.2em",
    left: "-.2em",
    backgroundColor: "inherit",
    transition: "transform .3s ease-in-out",
    boxSizing: "border-box"
  },
  ".cm-ySelectionCaret:hover > .cm-ySelectionCaretDot": {
    transformOrigin: "bottom center",
    transform: "scale(0)"
  },
  ".cm-ySelectionInfo": {
    position: "absolute",
    top: "-1.05em",
    left: "-1px",
    fontSize: ".75em",
    fontFamily: "serif",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: "normal",
    userSelect: "none",
    color: "white",
    paddingLeft: "2px",
    paddingRight: "2px",
    zIndex: 101,
    transition: "opacity .3s ease-in-out",
    backgroundColor: "inherit",
    // these should be separate
    opacity: 0,
    transitionDelay: "0s",
    whiteSpace: "nowrap"
  },
  ".cm-ySelectionCaret:hover > .cm-ySelectionInfo": {
    opacity: 1,
    transitionDelay: "0s"
  }
});
var yRemoteSelectionsAnnotation = cmState2.Annotation.define();
var YRemoteCaretWidget = class extends cmView2.WidgetType {
  /**
   * @param {string} color
   * @param {string} name
   */
  constructor(color, name) {
    super();
    this.color = color;
    this.name = name;
  }
  toDOM() {
    return (
      /** @type {HTMLElement} */
      element("span", [create5("class", "cm-ySelectionCaret"), create5("style", `background-color: ${this.color}; border-color: ${this.color}`)], [
        text("\u2060"),
        element("div", [
          create5("class", "cm-ySelectionCaretDot")
        ]),
        text("\u2060"),
        element("div", [
          create5("class", "cm-ySelectionInfo")
        ], [
          text(this.name)
        ]),
        text("\u2060")
      ])
    );
  }
  eq(widget) {
    return widget.color === this.color;
  }
  compare(widget) {
    return widget.color === this.color;
  }
  updateDOM() {
    return false;
  }
  get estimatedHeight() {
    return -1;
  }
  ignoreEvent() {
    return true;
  }
};
var YRemoteSelectionsPluginValue = class {
  /**
   * @param {cmView.EditorView} view
   */
  constructor(view) {
    this.conf = view.state.facet(ySyncFacet);
    this._listener = ({ added, updated, removed }, s, t) => {
      const clients = added.concat(updated).concat(removed);
      if (clients.findIndex((id2) => id2 !== this.conf.awareness.doc.clientID) >= 0) {
        view.dispatch({ annotations: [yRemoteSelectionsAnnotation.of([])] });
      }
    };
    this._awareness = this.conf.awareness;
    this._awareness.on("change", this._listener);
    this.decorations = cmState2.RangeSet.of([]);
  }
  destroy() {
    this._awareness.off("change", this._listener);
  }
  /**
   * @param {cmView.ViewUpdate} update
   */
  update(update) {
    const ytext = this.conf.ytext;
    const ydoc = (
      /** @type {Y.Doc} */
      ytext.doc
    );
    const awareness = this.conf.awareness;
    const decorations = [];
    const localAwarenessState = this.conf.awareness.getLocalState();
    if (localAwarenessState != null) {
      const hasFocus = update.view.hasFocus && update.view.dom.ownerDocument.hasFocus();
      const sel = hasFocus ? update.state.selection.main : null;
      const currentAnchor = localAwarenessState.cursor == null ? null : createRelativePositionFromJSON(localAwarenessState.cursor.anchor);
      const currentHead = localAwarenessState.cursor == null ? null : createRelativePositionFromJSON(localAwarenessState.cursor.head);
      if (sel != null) {
        const anchor = createRelativePositionFromTypeIndex(ytext, sel.anchor);
        const head = createRelativePositionFromTypeIndex(ytext, sel.head);
        if (localAwarenessState.cursor == null || !compareRelativePositions(currentAnchor, anchor) || !compareRelativePositions(currentHead, head)) {
          awareness.setLocalStateField("cursor", {
            anchor,
            head
          });
        }
      } else if (localAwarenessState.cursor != null && hasFocus) {
        awareness.setLocalStateField("cursor", null);
      }
    }
    awareness.getStates().forEach((state, clientid) => {
      if (clientid === awareness.doc.clientID) {
        return;
      }
      const cursor = state.cursor;
      if (cursor == null || cursor.anchor == null || cursor.head == null) {
        return;
      }
      const anchor = createAbsolutePositionFromRelativePosition(cursor.anchor, ydoc);
      const head = createAbsolutePositionFromRelativePosition(cursor.head, ydoc);
      if (anchor == null || head == null || anchor.type !== ytext || head.type !== ytext) {
        return;
      }
      const { color = "#30bced", name = "Anonymous" } = state.user || {};
      const colorLight = state.user && state.user.colorLight || color + "33";
      const start = min(anchor.index, head.index);
      const end = max(anchor.index, head.index);
      const startLine = update.view.state.doc.lineAt(start);
      const endLine = update.view.state.doc.lineAt(end);
      if (startLine.number === endLine.number) {
        decorations.push({
          from: start,
          to: end,
          value: cmView2.Decoration.mark({
            attributes: { style: `background-color: ${colorLight}` },
            class: "cm-ySelection"
          })
        });
      } else {
        decorations.push({
          from: start,
          to: startLine.from + startLine.length,
          value: cmView2.Decoration.mark({
            attributes: { style: `background-color: ${colorLight}` },
            class: "cm-ySelection"
          })
        });
        decorations.push({
          from: endLine.from,
          to: end,
          value: cmView2.Decoration.mark({
            attributes: { style: `background-color: ${colorLight}` },
            class: "cm-ySelection"
          })
        });
        for (let i = startLine.number + 1; i < endLine.number; i++) {
          const linePos = update.view.state.doc.line(i).from;
          decorations.push({
            from: linePos,
            to: linePos,
            value: cmView2.Decoration.line({
              attributes: { style: `background-color: ${colorLight}`, class: "cm-yLineSelection" }
            })
          });
        }
      }
      decorations.push({
        from: head.index,
        to: head.index,
        value: cmView2.Decoration.widget({
          side: head.index - anchor.index > 0 ? -1 : 1,
          // the local cursor should be rendered outside the remote selection
          block: false,
          widget: new YRemoteCaretWidget(color, name)
        })
      });
    });
    this.decorations = cmView2.Decoration.set(decorations, true);
  }
};
var yRemoteSelections = cmView2.ViewPlugin.fromClass(YRemoteSelectionsPluginValue, {
  decorations: (v) => v.decorations
});

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/y-codemirror.next/src/y-undomanager.js
var cmState3 = __toESM(require("@codemirror/state"), 1);
var cmView3 = __toESM(require("@codemirror/view"), 1);
var YUndoManagerConfig = class {
  /**
   * @param {Y.UndoManager} undoManager
   */
  constructor(undoManager) {
    this.undoManager = undoManager;
  }
  /**
   * @param {any} origin
   */
  addTrackedOrigin(origin) {
    this.undoManager.addTrackedOrigin(origin);
  }
  /**
   * @param {any} origin
   */
  removeTrackedOrigin(origin) {
    this.undoManager.removeTrackedOrigin(origin);
  }
  /**
   * @return {boolean} Whether a change was undone.
   */
  undo() {
    return this.undoManager.undo() != null;
  }
  /**
   * @return {boolean} Whether a change was redone.
   */
  redo() {
    return this.undoManager.redo() != null;
  }
};
var yUndoManagerFacet = cmState3.Facet.define({
  combine(inputs) {
    return inputs[inputs.length - 1];
  }
});
var yUndoManagerAnnotation = cmState3.Annotation.define();
var YUndoManagerPluginValue = class {
  /**
   * @param {cmView.EditorView} view
   */
  constructor(view) {
    this.view = view;
    this.conf = view.state.facet(yUndoManagerFacet);
    this._undoManager = this.conf.undoManager;
    this.syncConf = view.state.facet(ySyncFacet);
    this._beforeChangeSelection = null;
    this._onStackItemAdded = ({ stackItem, changedParentTypes }) => {
      if (changedParentTypes.has(this.syncConf.ytext) && this._beforeChangeSelection && !stackItem.meta.has(this)) {
        stackItem.meta.set(this, this._beforeChangeSelection);
      }
    };
    this._onStackItemPopped = ({ stackItem }) => {
      const sel = stackItem.meta.get(this);
      if (sel) {
        const selection = this.syncConf.fromYRange(sel);
        view.dispatch(view.state.update({
          selection,
          effects: [cmView3.EditorView.scrollIntoView(selection)]
        }));
        this._storeSelection();
      }
    };
    this._storeSelection = () => {
      this._beforeChangeSelection = this.syncConf.toYRange(this.view.state.selection.main);
    };
    this._undoManager.on("stack-item-added", this._onStackItemAdded);
    this._undoManager.on("stack-item-popped", this._onStackItemPopped);
    this._undoManager.addTrackedOrigin(this.syncConf);
  }
  /**
   * @param {cmView.ViewUpdate} update
   */
  update(update) {
    if (update.selectionSet && (update.transactions.length === 0 || update.transactions[0].annotation(ySyncAnnotation) !== this.syncConf)) {
      this._storeSelection();
    }
  }
  destroy() {
    this._undoManager.off("stack-item-added", this._onStackItemAdded);
    this._undoManager.off("stack-item-popped", this._onStackItemPopped);
    this._undoManager.removeTrackedOrigin(this.syncConf);
  }
};
var yUndoManager = cmView3.ViewPlugin.fromClass(YUndoManagerPluginValue);
var undo = ({ state, dispatch }) => state.facet(yUndoManagerFacet).undo() || true;
var redo = ({ state, dispatch }) => state.facet(yUndoManagerFacet).redo() || true;
var yUndoManagerKeymap = [
  { key: "Mod-z", run: undo, preventDefault: true },
  { key: "Mod-y", mac: "Mod-Shift-z", run: redo, preventDefault: true },
  { key: "Mod-Shift-z", run: redo, preventDefault: true }
];

// ../../../../Library/Application Support/Obsidian-WebUI/releases/ignis-splash19-20261107/node_modules/y-codemirror.next/src/index.js
var yCollab = (ytext, awareness, { undoManager = new UndoManager(ytext) } = {}) => {
  const ySyncConfig = new YSyncConfig(ytext, awareness);
  const plugins = [
    ySyncFacet.of(ySyncConfig),
    ySync
  ];
  if (awareness) {
    plugins.push(
      yRemoteSelectionsTheme,
      yRemoteSelections
    );
  }
  if (undoManager !== false) {
    plugins.push(
      yUndoManagerFacet.of(new YUndoManagerConfig(undoManager)),
      yUndoManager,
      cmView4.EditorView.domEventHandlers({
        beforeinput(e, view) {
          if (e.inputType === "historyUndo")
            return undo(view);
          if (e.inputType === "historyRedo")
            return redo(view);
          return false;
        }
      })
    );
  }
  return plugins;
};

// ../../packages/server-core/src/collab-cursor-limits.json
var collab_cursor_limits_default = {
  maxEncodedCursorChars: 512,
  maxDecodedCursorBytes: 384,
  maxSelections: 32
};

// ../../packages/bridge/src/collab-cursor-protocol.js
var MAX_SHARED_SELECTIONS = collab_cursor_limits_default.maxSelections;
var MAX_CURSOR_ENCODED_CHARS = collab_cursor_limits_default.maxEncodedCursorChars;
var BASE64 = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
function encodeBytes(bytes) {
  let raw = "";
  for (let i = 0; i < bytes.length; i += 8192) {
    raw += String.fromCharCode(...bytes.subarray(i, i + 8192));
  }
  return btoa(raw);
}
function decodeCursorPosition(value) {
  if (typeof value !== "string" || !value || value.length > MAX_CURSOR_ENCODED_CHARS || !BASE64.test(value))
    return null;
  try {
    const raw = atob(value);
    if (!raw || raw.length > collab_cursor_limits_default.maxDecodedCursorBytes)
      return null;
    const bytes = Uint8Array.from(raw, (ch) => ch.charCodeAt(0));
    const canonical = encodeRelativePosition(decodeRelativePosition(bytes));
    if (canonical.length !== bytes.length || canonical.some((byte, i) => byte !== bytes[i]))
      return null;
    return bytes;
  } catch {
    return null;
  }
}
function encodeCursorSelection(text2, anchor, head) {
  const affinity = (index) => anchor === head ? -1 : index === Math.min(anchor, head) ? 0 : -1;
  const at = (index) => encodeBytes(encodeRelativePosition(
    createRelativePositionFromTypeIndex(
      text2,
      Math.max(0, Math.min(text2.length, index)),
      affinity(index)
    )
  ));
  const result = { anchor: at(anchor), head: at(head) };
  return decodeCursorPosition(result.anchor) && decodeCursorPosition(result.head) ? result : null;
}
function encodeCursorSelections(text2, ranges, mainIndex = 0) {
  if (!Array.isArray(ranges) || ranges.length < 1 || ranges.length > MAX_SHARED_SELECTIONS || !Number.isSafeInteger(mainIndex) || mainIndex < 0 || mainIndex >= ranges.length)
    return null;
  const selections = [];
  for (const selection of ranges) {
    if (!selection || !Number.isSafeInteger(selection.anchor) || !Number.isSafeInteger(selection.head))
      return null;
    const encoded = encodeCursorSelection(text2, selection.anchor, selection.head);
    if (!encoded)
      return null;
    selections.push(encoded);
  }
  return { selections, mainIndex, ...selections[mainIndex] };
}
function selectionEntries(peer) {
  const entries = Array.isArray(peer?.selections) ? peer.selections : peer?.anchor != null && peer?.head != null ? [{ anchor: peer.anchor, head: peer.head }] : [];
  if (entries.length > MAX_SHARED_SELECTIONS)
    return [];
  return entries.map((entry) => entry && decodeCursorPosition(entry.anchor) && decodeCursorPosition(entry.head) ? { anchor: entry.anchor, head: entry.head } : null);
}
function resolveCursorSelection(text2, entry) {
  const start = decodeCursorPosition(entry?.anchor);
  const end = decodeCursorPosition(entry?.head);
  if (!start || !end || !text2?.doc)
    return null;
  try {
    const a = createAbsolutePositionFromRelativePosition(
      decodeRelativePosition(start),
      text2.doc
    );
    const b = createAbsolutePositionFromRelativePosition(
      decodeRelativePosition(end),
      text2.doc
    );
    if (!a || !b || a.type !== text2 || b.type !== text2)
      return null;
    return { anchor: a.index, head: b.index };
  } catch {
    return null;
  }
}
function resolveCursorSelections(text2, peer) {
  return selectionEntries(peer).map((entry) => resolveCursorSelection(text2, entry));
}

// src/cursor-appearance.ts
var NORMAL_CURSOR_APPEARANCE = {
  calm: false,
  width: 1
};
function safeCalmCursorWidth(value) {
  return value === 1 || value === 2 || value === 3 ? value : 1;
}
function displayCursorColor(original, calm, darkTheme) {
  const valid = /^#[0-9a-f]{6}$/i.test(original || "");
  const color = valid ? original : "#59baf2";
  if (!calm)
    return color;
  const neutral = darkTheme ? [126, 138, 150] : [66, 77, 90];
  const source = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  return "#" + source.map((channel, index) => Math.round(neutral[index] * 0.86 + channel * 0.14).toString(16).padStart(2, "0")).join("");
}
function cursorPaintStyle(original, appearance, darkTheme = false) {
  const calm = appearance.calm === true;
  return {
    color: displayCursorColor(original, calm, darkTheme),
    width: calm ? safeCalmCursorWidth(appearance.width) : 2,
    highlightOpacity: calm ? 0.08 : 0.24,
    labelFontSize: calm ? "10px" : "11px",
    labelPadding: calm ? "1px 3px" : "2px 5px",
    labelFontWeight: calm ? "500" : "600"
  };
}

// ../../packages/bridge/src/cursor-label-layout.js
var GAP = 3;
var MAX_BADGE_DISTANCE = 96;
function finiteRect(rect) {
  return rect && [rect.left, rect.top, rect.right, rect.bottom].every(Number.isFinite) && rect.right > rect.left && rect.bottom > rect.top;
}
function overlaps(a, b) {
  return a.left < b.right + GAP && a.right + GAP > b.left && a.top < b.bottom + GAP && a.bottom + GAP > b.top;
}
function within(rect, bounds) {
  return rect.left >= bounds.left && rect.top >= bounds.top && rect.right <= bounds.right && rect.bottom <= bounds.bottom;
}
function rectangle(left, top, width, height) {
  return { left, top, right: left + width, bottom: top + height };
}
function createOverlaySpace(host) {
  if (!host?.getBoundingClientRect)
    return null;
  const visual = host.getBoundingClientRect();
  const width = host.offsetWidth || visual.width;
  const height = host.offsetHeight || visual.height;
  const scaleX = visual.width / width;
  const scaleY = visual.height / height;
  if (!finiteRect(visual) || !Number.isFinite(scaleX) || !Number.isFinite(scaleY) || scaleX <= 0 || scaleY <= 0)
    return null;
  const toLocal = (rect) => ({
    left: (rect.left - visual.left) / scaleX,
    top: (rect.top - visual.top) / scaleY,
    right: (rect.right - visual.left) / scaleX,
    bottom: (rect.bottom - visual.top) / scaleY
  });
  return {
    bounds: rectangle(0, 0, width, height),
    toLocal,
    scaleX,
    scaleY
  };
}
function cursorLabelTextColor(background) {
  const valid = /^#([a-f0-9]{6})$/i.exec(background || "");
  if (!valid)
    return "#000000";
  const hex = valid[1];
  const components = [0, 2, 4].map((index) => {
    const c = parseInt(hex.slice(index, index + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = components[0] * 0.2126 + components[1] * 0.7152 + components[2] * 0.0722;
  return luminance >= Math.sqrt(0.0525) - 0.05 ? "#000000" : "#ffffff";
}
function cursorHighlightTint(color, requestedOpacity = 0.24) {
  const opacity = Number.isFinite(requestedOpacity) ? Math.max(0, Math.min(0.24, requestedOpacity)) : 0.24;
  if (!/^#[0-9a-f]{6}$/i.test(color || "")) {
    return `rgba(89, 186, 242, ${opacity})`;
  }
  const channels = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));
  return `rgba(${channels.join(", ")}, ${opacity})`;
}
function candidates(item, previous) {
  const { caret, width, height } = item;
  const x = caret.left;
  const above = caret.top - height - GAP;
  const below = caret.bottom + GAP;
  const offsets = [0, -width, 9, -width - 9, -width / 2];
  const choices = [];
  if (previous && Number.isFinite(previous.dx) && Number.isFinite(previous.dy) && Math.abs(previous.dx) <= MAX_BADGE_DISTANCE + width && Math.abs(previous.dy) <= MAX_BADGE_DISTANCE) {
    choices.push([x + previous.dx, caret.top + previous.dy]);
  }
  for (const y of [
    above,
    below,
    above - height - GAP,
    below + height + GAP,
    above - 2 * (height + GAP),
    below + 2 * (height + GAP)
  ]) {
    for (const offset of offsets)
      choices.push([x + offset, y]);
  }
  const center = caret.top + (caret.bottom - caret.top - height) / 2;
  choices.push([x + 12, center], [x - width - 12, center]);
  return choices;
}
function layoutCursorLabels(items, obstacles, bounds, previous = /* @__PURE__ */ new Map()) {
  const placed = /* @__PURE__ */ new Map();
  if (!finiteRect(bounds))
    return placed;
  const reserved = obstacles.filter(finiteRect).slice();
  const ordered = [...items].sort((a, b) => a.key.localeCompare(b.key));
  for (const item of ordered) {
    if (!item.caret || !Number.isFinite(item.caret.left) || !Number.isFinite(item.caret.top) || !Number.isFinite(item.caret.bottom) || !Number.isFinite(item.width) || !Number.isFinite(item.height) || item.width <= 0 || item.height <= 0)
      continue;
    for (const [left, top] of candidates(item, previous.get(item.key))) {
      const rect = rectangle(left, top, item.width, item.height);
      if (!within(rect, bounds) || reserved.some((other) => overlaps(rect, other))) {
        continue;
      }
      placed.set(item.key, {
        left,
        top,
        dx: left - item.caret.left,
        dy: top - item.caret.top
      });
      reserved.push(rect);
      break;
    }
  }
  return placed;
}
function visibleContentObstacles(contentDOM, space, viewport, limit = 1500) {
  if (!space || !contentDOM?.ownerDocument?.createTreeWalker || !contentDOM.ownerDocument.createRange)
    return null;
  const doc2 = contentDOM.ownerDocument;
  const walker = doc2.createTreeWalker(contentDOM, doc2.defaultView?.NodeFilter?.SHOW_TEXT ?? 4);
  const range = doc2.createRange();
  const found = [];
  const collect = (viewportRect) => {
    const rect = space.toLocal(viewportRect);
    if (!finiteRect(rect) || !overlaps(rect, viewport))
      return true;
    if (found.length >= limit)
      return false;
    found.push(rect);
    return true;
  };
  let node;
  try {
    while (node = walker.nextNode()) {
      if (!node.textContent?.length)
        continue;
      range.selectNodeContents(node);
      for (const fragment2 of range.getClientRects()) {
        if (!collect(fragment2))
          return null;
      }
    }
    const occupied = contentDOM.querySelectorAll(
      "img,video,canvas,svg,iframe,object,embed,hr,table,input,textarea,button,select,[contenteditable='false'],.cm-widget,.cm-widgetBuffer"
    );
    for (const element2 of occupied) {
      if (!collect(element2.getBoundingClientRect()))
        return null;
    }
    return found;
  } catch {
    return null;
  } finally {
    range.detach?.();
  }
}

// ../../packages/server-core/src/cursor-viewport.ts
function observeCursorViewport(host, scrollDOM, repaint, viewportChange = repaint) {
  const owner = host.ownerDocument.defaultView || window;
  const originalPosition = host.style.getPropertyValue("position");
  const originalPriority = host.style.getPropertyPriority("position");
  let adjusted = false;
  const ensureContainingBlock = () => {
    if (owner.getComputedStyle(host).position === "static") {
      host.style.setProperty("position", "relative", "important");
      adjusted = true;
    }
  };
  const onGeometryChange = () => {
    ensureContainingBlock();
    repaint();
  };
  const onCapturedScroll = (event) => {
    const target = event.target;
    if (!(target instanceof Node) || host.contains(target) || target.contains(host))
      onGeometryChange();
  };
  const onViewportChange = () => {
    ensureContainingBlock();
    viewportChange();
  };
  ensureContainingBlock();
  owner.addEventListener("scroll", onCapturedScroll, { capture: true, passive: true });
  scrollDOM.addEventListener("scroll", onGeometryChange, { passive: true });
  owner.addEventListener("resize", onViewportChange);
  owner.visualViewport?.addEventListener("resize", onViewportChange);
  owner.visualViewport?.addEventListener("scroll", onViewportChange);
  return () => {
    owner.removeEventListener("scroll", onCapturedScroll, true);
    scrollDOM.removeEventListener("scroll", onGeometryChange);
    owner.removeEventListener("resize", onViewportChange);
    owner.visualViewport?.removeEventListener("resize", onViewportChange);
    owner.visualViewport?.removeEventListener("scroll", onViewportChange);
    if (adjusted && host.style.getPropertyValue("position") === "relative") {
      if (originalPosition) {
        host.style.setProperty("position", originalPosition, originalPriority);
      } else {
        host.style.removeProperty("position");
      }
    }
  };
}

// src/selection-decorations.ts
var import_state = require("@codemirror/state");
var import_view = require("@codemirror/view");
var MAX_REMOTE_MARKS = 480;
var replaceRemoteMarks = import_state.StateEffect.define();
function makeMarkDecorations(marks, length2) {
  const ranges = [];
  for (const { from: from2, to, color, opacity } of marks.slice(0, MAX_REMOTE_MARKS)) {
    if (!Number.isSafeInteger(from2) || !Number.isSafeInteger(to))
      continue;
    const start = Math.max(0, Math.min(length2, from2));
    const end = Math.max(0, Math.min(length2, to));
    if (start >= end)
      continue;
    ranges.push(import_view.Decoration.mark({
      class: "ignis-native-remote-highlight",
      attributes: { style: `background-color: ${cursorHighlightTint(color, opacity)};` },
      inclusive: false
    }).range(start, end));
  }
  return ranges.length ? import_view.Decoration.set(ranges, true) : import_view.Decoration.none;
}
var remoteSelectionField = import_state.StateField.define({
  create: () => import_view.Decoration.none,
  update(value, transaction) {
    let next = value.map(transaction.changes);
    for (const effect of transaction.effects) {
      if (effect.is(replaceRemoteMarks)) {
        next = makeMarkDecorations(effect.value, transaction.state.doc.length);
      }
    }
    return next;
  },
  provide: (field) => import_view.EditorView.decorations.from(field)
});
var remoteSelectionExtension = remoteSelectionField;

// src/presence.ts
var encodeSelections = encodeCursorSelections;
var resolveSelections = resolveCursorSelections;
function safeSelections(item) {
  if (Array.isArray(item.selections)) {
    if (item.selections.length > MAX_SHARED_SELECTIONS)
      return [];
    const selections = [];
    for (const entry of item.selections) {
      if (!entry || typeof entry !== "object")
        return [];
      const anchor = entry.anchor;
      const head = entry.head;
      if (!decodeCursorPosition(anchor) || !decodeCursorPosition(head))
        return [];
      selections.push({ anchor, head });
    }
    return selections;
  }
  return decodeCursorPosition(item.anchor) && decodeCursorPosition(item.head) ? [{ anchor: item.anchor, head: item.head }] : [];
}
function sanitizeCursorMessage(item) {
  const data = item && typeof item === "object" ? item : {};
  const selections = safeSelections(data);
  const requested = data.mainIndex;
  const mainIndex = Number.isSafeInteger(requested) && requested >= 0 && requested < selections.length ? requested : 0;
  const primary = selections[mainIndex];
  return {
    selections,
    mainIndex,
    anchor: primary?.anchor || null,
    head: primary?.head || null
  };
}
function sanitizePeers(input, selfId) {
  if (!Array.isArray(input))
    return [];
  const unique = /* @__PURE__ */ new Set();
  const peers = [];
  for (const item of input) {
    if (!item || typeof item !== "object" || typeof item.id !== "string" || item.id.length > 128 || !item.id || item.id === selfId || unique.has(item.id))
      continue;
    unique.add(item.id);
    peers.push({
      id: item.id,
      name: typeof item.name === "string" ? item.name.slice(0, 40) : "Peer",
      color: typeof item.color === "string" && /^#[a-fA-F0-9]{6}$/.test(item.color) ? item.color : "#59baf2",
      ...sanitizeCursorMessage(item)
    });
  }
  return peers;
}
var CursorOverlay = class {
  constructor(view, mobile = false, appearance = NORMAL_CURSOR_APPEARANCE) {
    this.view = view;
    this.mobile = mobile;
    this.appearance = {
      calm: appearance.calm === true,
      width: safeCalmCursorWidth(appearance.width)
    };
    this.root = document.createElement("div");
    this.root.className = "ignis-native-cursors";
    this.root.setAttribute("aria-hidden", "true");
    Object.assign(this.root.style, {
      position: "absolute",
      inset: "0",
      overflow: "hidden",
      pointerEvents: "none",
      zIndex: "8"
    });
    this.detachGeometry = observeCursorViewport(
      view.dom,
      view.scrollDOM,
      this.scroll,
      this.mobile ? this.mobileViewportChange : this.scroll
    );
    view.dom.appendChild(this.root);
    this.roster = document.createElement("details");
    this.roster.className = "ignis-native-people-roster";
    Object.assign(this.roster.style, {
      position: mobile ? "fixed" : "absolute",
      top: mobile ? "auto" : "5px",
      right: mobile ? "auto" : "6px",
      left: mobile ? "max(12px, env(safe-area-inset-left, 0px))" : "auto",
      maxWidth: "min(65vw, 250px)",
      maxHeight: "42vh",
      overflow: "auto",
      zIndex: "9",
      pointerEvents: "auto",
      background: "var(--background-primary, #202127)",
      color: "var(--text-normal, #fff)",
      fontSize: "12px",
      borderRadius: "5px",
      padding: "3px 6px",
      boxShadow: "0 1px 5px #0004"
    });
    this.rosterTitle = document.createElement("summary");
    this.rosterTitle.style.cursor = "pointer";
    this.rosterTitle.setAttribute("aria-label", "Open Ignis collaborators");
    if (mobile) {
      Object.assign(this.roster.style, {
        zIndex: "1000",
        overflow: "visible",
        padding: "0",
        borderRadius: "12px",
        boxShadow: "0 3px 18px #0006"
      });
      Object.assign(this.rosterTitle.style, {
        display: "flex",
        alignItems: "center",
        minHeight: "44px",
        padding: "0 14px",
        fontSize: "13px",
        fontWeight: "600",
        touchAction: "manipulation",
        whiteSpace: "nowrap"
      });
    }
    this.roster.appendChild(this.rosterTitle);
    this.rosterList = document.createElement("div");
    this.rosterList.style.maxHeight = "35vh";
    this.rosterList.style.overflowY = "auto";
    if (mobile) {
      Object.assign(this.rosterList.style, {
        position: "absolute",
        bottom: "calc(100% + 8px)",
        left: "0",
        minWidth: "min(78vw, 240px)",
        maxWidth: "min(86vw, 300px)",
        padding: "8px",
        borderRadius: "10px",
        background: "var(--background-primary, #202127)",
        boxShadow: "0 4px 18px #0006"
      });
    }
    this.roster.appendChild(this.rosterList);
    if (mobile) {
      document.body.appendChild(this.roster);
      this.positionMobileRoster();
    } else {
      view.dom.appendChild(this.roster);
    }
    this.contentMutation = typeof MutationObserver !== "undefined" && view.contentDOM ? new MutationObserver(this.scroll) : null;
    this.contentMutation?.observe(view.contentDOM, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["style", "class"]
    });
    document.fonts?.addEventListener?.("loadingdone", this.scroll);
  }
  root;
  roster;
  rosterTitle;
  rosterList;
  rosterFingerprint = "";
  nodes = /* @__PURE__ */ new Map();
  lastBadgePositions = /* @__PURE__ */ new Map();
  peers = [];
  text = null;
  raf = 0;
  detachGeometry;
  scroll = () => this.schedule();
  contentMutation;
  mobileViewportChange = () => {
    this.positionMobileRoster();
    this.schedule();
  };
  highlightFingerprint = "";
  highlightEpoch = 0;
  highlightsLimited = false;
  appearance;
  positionMobileRoster() {
    if (!this.mobile)
      return;
    const viewport = window.visualViewport;
    const height = viewport?.height ?? window.innerHeight;
    const y = (viewport?.offsetTop ?? 0) + height - 104;
    this.roster.style.top = Math.max(12, Math.min(
      window.innerHeight - 56,
      y
    )) + "px";
    this.rosterList.style.maxHeight = Math.max(88, height - 180) + "px";
  }
  isDarkTheme() {
    return document.body?.classList.contains("theme-dark") === true;
  }
  shownColor(peer) {
    return displayCursorColor(
      peer.color,
      this.appearance.calm,
      this.isDarkTheme()
    );
  }
  setAppearance(next) {
    const safe = {
      calm: next.calm === true,
      width: safeCalmCursorWidth(next.width)
    };
    if (safe.calm === this.appearance.calm && safe.width === this.appearance.width)
      return;
    this.appearance = safe;
    this.rosterFingerprint = "";
    this.syncHighlights();
    this.updateRoster();
    this.schedule();
  }
  set(text2, peers) {
    this.text = text2;
    this.peers = peers;
    this.syncHighlights();
    this.updateRoster();
    if (!text2 || peers.length === 0) {
      this.clear();
    } else {
      this.schedule();
    }
  }
  updateRoster() {
    this.roster.hidden = this.peers.length === 0;
    this.rosterTitle.textContent = this.peers.length + " other editor" + (this.peers.length === 1 ? "" : "s") + " \xB7 show locations";
    this.rosterTitle.setAttribute("aria-label", this.rosterTitle.textContent);
    const fingerprint = this.peers.map((peer) => [
      peer.id,
      peer.name,
      this.shownColor(peer),
      this.appearance.calm
    ].join(":")).join("|");
    if (fingerprint === this.rosterFingerprint)
      return;
    this.rosterFingerprint = fingerprint;
    this.rosterList.replaceChildren();
    for (const peer of this.peers) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "ignis-native-people-jump";
      button.dataset.ignisPeer = peer.id;
      button.textContent = peer.name;
      button.title = "Go to " + peer.name + "'s cursor";
      Object.assign(button.style, {
        display: "block",
        width: "100%",
        textAlign: "left",
        color: "var(--text-normal, #fff)",
        background: "transparent",
        border: "0",
        borderLeft: (this.appearance.calm ? "2px solid " : "3px solid ") + this.shownColor(peer),
        padding: this.mobile ? "12px 8px" : "4px",
        minHeight: this.mobile ? "44px" : "auto",
        cursor: "pointer"
      });
      button.addEventListener("click", () => {
        const current = this.peers.find((entry) => entry.id === peer.id);
        if (!current || !this.text)
          return;
        const selections = resolveSelections(this.text, current);
        const main = current.mainIndex ?? 0;
        const head = selections[main]?.head;
        if (head === void 0)
          return;
        const pos = Math.max(0, Math.min(head, this.view.state.doc.length));
        const block = this.view.lineBlockAt(pos);
        this.view.scrollDOM.scrollTop = Math.max(
          0,
          block.top - this.view.scrollDOM.clientHeight / 2
        );
      });
      this.rosterList.appendChild(button);
    }
  }
  discard(id2) {
    const record = this.nodes.get(id2);
    if (!record)
      return;
    record.caret.remove();
    this.nodes.delete(id2);
    this.lastBadgePositions.delete(id2);
  }
  clear() {
    if (this.raf)
      cancelAnimationFrame(this.raf);
    this.raf = 0;
    for (const id2 of [...this.nodes.keys()])
      this.discard(id2);
    this.publishHighlights([]);
  }
  publishHighlights(marks) {
    const fingerprint = JSON.stringify(marks);
    if (fingerprint === this.highlightFingerprint)
      return;
    this.highlightFingerprint = fingerprint;
    const epoch = ++this.highlightEpoch;
    queueMicrotask(() => {
      if (epoch !== this.highlightEpoch || !this.view.dom.isConnected || !this.view.dispatch || !this.view.state?.field)
        return;
      try {
        if (this.view.state.field(remoteSelectionField, false) === void 0)
          return;
        this.view.dispatch({ effects: replaceRemoteMarks.of(marks) });
      } catch {
      }
    });
  }
  syncHighlights() {
    const marks = [];
    this.highlightsLimited = false;
    if (this.text) {
      const length2 = this.view.state.doc.length;
      for (const peer of this.peers) {
        for (const selection of resolveSelections(this.text, peer)) {
          if (!selection)
            continue;
          const from2 = Math.max(0, Math.min(length2, selection.anchor, selection.head));
          const to = Math.min(length2, Math.max(selection.anchor, selection.head));
          if (from2 >= to)
            continue;
          if (marks.length < MAX_REMOTE_MARKS) {
            marks.push({
              from: from2,
              to,
              color: this.shownColor(peer),
              opacity: this.appearance.calm ? 0.08 : 0.24
            });
          } else {
            this.highlightsLimited = true;
          }
        }
      }
    }
    this.publishHighlights(marks);
  }
  schedule() {
    if (!this.raf && this.root.isConnected) {
      this.raf = requestAnimationFrame(() => this.paint());
    }
  }
  paint() {
    this.raf = 0;
    if (!this.text)
      return;
    const space = createOverlaySpace(this.view.dom);
    if (!space) {
      for (const item of this.nodes.values())
        item.caret.style.display = "none";
      return;
    }
    const bounds = space.bounds;
    const scrollBounds = space.toLocal(this.view.scrollDOM.getBoundingClientRect());
    const viewBounds = {
      left: Math.max(0, scrollBounds.left),
      top: Math.max(0, scrollBounds.top),
      right: Math.min(bounds.right, scrollBounds.right),
      bottom: Math.min(bounds.bottom, scrollBounds.bottom)
    };
    const visible = /* @__PURE__ */ new Set();
    const badgeItems = [];
    const caretBlockers = [];
    for (const peer of this.peers) {
      const selections = resolveSelections(this.text, peer);
      const paint = cursorPaintStyle(peer.color, this.appearance, this.isDarkTheme());
      const mainIndex = Number.isSafeInteger(peer.mainIndex) && peer.mainIndex >= 0 && peer.mainIndex < selections.length ? peer.mainIndex : 0;
      for (const [index, selection] of selections.entries()) {
        if (!selection)
          continue;
        const key = peer.id + ":" + index;
        visible.add(key);
        let record = this.nodes.get(key);
        if (!record) {
          const caret = document.createElement("div");
          caret.className = "ignis-native-remote-caret";
          caret.dataset.ignisPeer = peer.id;
          caret.dataset.ignisSelection = String(index);
          Object.assign(caret.style, {
            position: "absolute",
            width: paint.width + "px",
            pointerEvents: "none",
            backgroundColor: paint.color
          });
          const label = document.createElement("span");
          label.className = "ignis-native-remote-label";
          Object.assign(label.style, {
            position: "absolute",
            left: "0",
            top: "0",
            color: cursorLabelTextColor(paint.color),
            backgroundColor: paint.color,
            fontSize: paint.labelFontSize,
            fontWeight: paint.labelFontWeight,
            borderRadius: "3px",
            padding: paint.labelPadding,
            whiteSpace: "nowrap",
            maxWidth: "180px",
            overflow: "hidden",
            textOverflow: "ellipsis"
          });
          caret.appendChild(label);
          this.root.appendChild(caret);
          record = { caret, label };
          this.nodes.set(key, record);
        }
        record.label.textContent = peer.name;
        record.label.style.display = index === mainIndex ? "" : "none";
        record.label.style.visibility = "hidden";
        record.label.style.color = cursorLabelTextColor(paint.color);
        record.label.style.backgroundColor = paint.color;
        record.label.style.fontSize = paint.labelFontSize;
        record.label.style.fontWeight = paint.labelFontWeight;
        record.label.style.padding = paint.labelPadding;
        record.caret.style.width = paint.width + "px";
        record.caret.style.backgroundColor = paint.color;
        const at = Math.min(this.view.state.doc.length, selection.head);
        const coords = this.view.coordsAtPos(at);
        const local = coords ? space.toLocal(coords) : null;
        const onScreen = !!local && local.bottom >= viewBounds.top && local.top <= viewBounds.bottom && local.right >= viewBounds.left && local.left <= viewBounds.right;
        record.caret.style.display = onScreen ? "" : "none";
        if (local && onScreen) {
          const { left, top, bottom } = local;
          record.caret.style.left = left + "px";
          record.caret.style.top = top + "px";
          record.caret.style.height = Math.max(1, bottom - top) + "px";
          caretBlockers.push({
            left: left - 1,
            top,
            right: left + paint.width + 1,
            bottom
          });
          if (index === mainIndex && peer.name) {
            const measured = record.label.getBoundingClientRect();
            badgeItems.push({
              key,
              caret: { left, top, bottom },
              width: measured.width / space.scaleX,
              height: measured.height / space.scaleY,
              label: record.label
            });
          }
        }
      }
    }
    for (const id2 of [...this.nodes.keys()]) {
      if (!visible.has(id2))
        this.discard(id2);
    }
    const textRects = visibleContentObstacles(this.view.contentDOM, space, viewBounds);
    const obstacles = textRects ? [...textRects, ...caretBlockers] : [];
    if (!this.roster.hidden) {
      obstacles.push(space.toLocal(this.roster.getBoundingClientRect()));
    }
    const placements = textRects ? layoutCursorLabels(badgeItems, obstacles, viewBounds, this.lastBadgePositions) : /* @__PURE__ */ new Map();
    for (const item of badgeItems) {
      const placement = placements.get(item.key);
      if (!placement)
        continue;
      item.label.style.left = placement.left - item.caret.left + "px";
      item.label.style.top = placement.top - item.caret.top + "px";
      item.label.style.visibility = "visible";
      this.lastBadgePositions.set(item.key, placement);
    }
    this.rosterTitle.textContent = this.peers.length + " other editor" + (this.peers.length === 1 ? "" : "s") + (this.highlightsLimited ? " \xB7 highlights limited" : " \xB7 show locations");
    this.rosterTitle.setAttribute("aria-label", this.rosterTitle.textContent);
  }
  destroy() {
    this.clear();
    this.detachGeometry();
    this.contentMutation?.disconnect();
    document.fonts?.removeEventListener?.("loadingdone", this.scroll);
    this.root.remove();
    this.roster.remove();
  }
};

// ../../packages/bridge/src/collaboration-editor.js
var import_fast_diff = __toESM(require_diff(), 1);
function deltaToChanges(delta) {
  const changes = [];
  let pos = 0;
  let from2 = null;
  let deleted = 0;
  let inserted = "";
  function flush() {
    if (from2 !== null) {
      changes.push({ from: from2, to: from2 + deleted, insert: inserted });
      from2 = null;
      deleted = 0;
      inserted = "";
    }
  }
  for (const operation of delta) {
    if (Number.isInteger(operation.retain)) {
      flush();
      pos += operation.retain;
    } else if (Number.isInteger(operation.delete)) {
      if (from2 === null) {
        from2 = pos;
      }
      deleted += operation.delete;
      pos += operation.delete;
    } else if (typeof operation.insert === "string") {
      if (from2 === null) {
        from2 = pos;
      }
      inserted += operation.insert;
    } else {
      throw new Error("Unexpected non-text CRDT operation");
    }
  }
  flush();
  return changes;
}

// ../../packages/bridge/src/composition-rebase.js
function independentCompositionDelta(delta, guard) {
  if (!guard || !Number.isSafeInteger(guard.from) || !Number.isSafeInteger(guard.to))
    return false;
  const changes = deltaToChanges(delta);
  return changes.every(({ from: from2, to }) => to < guard.from || from2 > guard.to);
}

// ../../packages/bridge/src/causal-history.js
function hasMissingYjsAncestors(doc2) {
  return Boolean(doc2?.store?.pendingStructs?.missing?.size);
}
var MAX_CAUSAL_REPAIR_ATTEMPTS = 4;
function causalRepairDelay(attempt) {
  return Math.min(2400, 240 * 2 ** Math.min(attempt, MAX_CAUSAL_REPAIR_ATTEMPTS));
}

// src/prejoin-rebase.ts
var import_fast_diff2 = __toESM(require_diff());
function textEdits(before, after) {
  const edits = [];
  let position = 0;
  let start = null;
  let removed = 0;
  let inserted = "";
  const flush = () => {
    if (start !== null) {
      edits.push({ from: start, to: start + removed, insert: inserted });
      start = null;
      removed = 0;
      inserted = "";
    }
  };
  for (const [kind, content] of (0, import_fast_diff2.default)(before, after)) {
    if (kind === import_fast_diff2.default.EQUAL) {
      flush();
      position += content.length;
    } else if (kind === import_fast_diff2.default.DELETE) {
      if (start === null)
        start = position;
      removed += content.length;
      position += content.length;
    } else {
      if (start === null)
        start = position;
      inserted += content;
    }
  }
  flush();
  return edits;
}
function compete(left, right) {
  const li = left.from === left.to;
  const ri = right.from === right.to;
  if (li && ri)
    return left.from === right.from;
  if (li)
    return left.from >= right.from && left.from <= right.to;
  if (ri)
    return right.from >= left.from && right.from <= left.to;
  return left.from < right.to && right.from < left.to;
}
function rebasePrejoinText(ancestor, local, remote) {
  if (local === remote)
    return { kind: "merged", text: remote };
  if (local === ancestor)
    return { kind: "merged", text: remote };
  if (remote === ancestor)
    return { kind: "merged", text: local };
  const localEdits = textEdits(ancestor, local);
  const remoteEdits = textEdits(ancestor, remote);
  if (localEdits.some((left) => remoteEdits.some((right) => compete(left, right)))) {
    return { kind: "review" };
  }
  let text2 = remote;
  for (const edit of localEdits.reverse()) {
    const shift = remoteEdits.filter((remoteEdit) => remoteEdit.to < edit.from || remoteEdit.to === edit.from && remoteEdit.from !== remoteEdit.to).reduce((value, change) => value + change.insert.length - (change.to - change.from), 0);
    const from2 = edit.from + shift;
    const to = edit.to + shift;
    if (from2 < 0 || to > text2.length || from2 > to)
      return { kind: "review" };
    text2 = text2.slice(0, from2) + edit.insert + text2.slice(to);
  }
  return { kind: "merged", text: text2 };
}
function deltaForText(before, after) {
  return (0, import_fast_diff2.default)(before, after).map(([kind, value]) => kind === import_fast_diff2.default.EQUAL ? { retain: value.length } : kind === import_fast_diff2.default.DELETE ? { delete: value.length } : { insert: value });
}

// src/live.ts
var REMOTE = Symbol("ignis-remote");
var UNDO_BOUNDARY_REPAIR = Symbol("ignis-undo-boundary-repair");
function liveBoundary(doc2, position) {
  if (!position.item)
    return null;
  const item = getItem(doc2.store, position.item);
  if (!item || item.deleted)
    return null;
  return createAbsolutePositionFromRelativePosition(position, doc2)?.index ?? null;
}
var MAX_UPDATE_BYTES = 1024 * 1024;
var MAX_FRAME_BYTES = 8 * 1024 * 1024;
var MAX_COMPOSITION_BUFFER_BYTES = 4 * 1024 * 1024;
var ID_PATTERN = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
function encode(update) {
  let result = "";
  const step = 8192;
  for (let i = 0; i < update.length; i += step) {
    result += String.fromCharCode(...update.subarray(i, i + step));
  }
  return btoa(result);
}
function decode(input) {
  if (typeof input !== "string" || input.length > Math.ceil(MAX_FRAME_BYTES * 4 / 3) + 4) {
    throw new Error("Oversized or invalid collaboration frame");
  }
  const data = atob(input);
  if (data.length > MAX_FRAME_BYTES)
    throw new Error("Oversized collaboration frame");
  return Uint8Array.from(data, (char) => char.charCodeAt(0));
}
function newRoom(path, documentId) {
  return {
    path,
    documentId,
    wasKnown: !!documentId,
    preJoinBase: null,
    doc: null,
    text: null,
    undo: null,
    persistence: null,
    hydrated: false,
    hydration: null,
    views: /* @__PURE__ */ new Set(),
    initializing: false,
    joined: false,
    blocked: false,
    composing: false,
    imeGuard: null,
    pendingHandshake: false,
    waiting: [],
    waitingBytes: 0,
    sentSeq: 0,
    savedSeq: 0,
    retryCount: 0,
    retryTimer: null,
    causalRepairAttempts: 0,
    causalRepairTimer: null,
    snapshot: null,
    selfId: null,
    peers: /* @__PURE__ */ new Map(),
    cursorTimer: null,
    lastCursor: null,
    undoIntent: null,
    redoIntent: null,
    undoReview: null
  };
}
var NativeYjs = class {
  constructor(opts) {
    this.opts = opts;
  }
  rooms = /* @__PURE__ */ new Map();
  paths = /* @__PURE__ */ new Map();
  bound = /* @__PURE__ */ new Map();
  overlays = /* @__PURE__ */ new Map();
  compartment = new import_state2.Compartment();
  online = false;
  disposed = false;
  compositionState(path) {
    const room = path ? this.rooms.get(path) : void 0;
    return {
      composing: room?.composing === true,
      peerEditWaiting: !!(room?.composing && room.waiting.length)
    };
  }
  extension() {
    const manager = this;
    return [
      this.compartment.of([]),
      remoteSelectionExtension,
      import_view2.ViewPlugin.fromClass(class {
        constructor(view) {
          this.view = view;
          manager.observe(view);
        }
        update(update) {
          manager.observe(update.view);
          if (update.docChanged)
            manager.trackImeRange(update);
          if (update.docChanged)
            manager.captureLocalUndoIntent(update);
          if (update.selectionSet || update.docChanged || update.focusChanged) {
            manager.selectionChanged(update.view);
          }
        }
        destroy() {
          manager.forget(this.view);
        }
      }, {
        eventHandlers: {
          compositionstart(_event, view) {
            manager.setComposing(view, true);
            return false;
          },
          compositionend(_event, view) {
            setTimeout(() => manager.setComposing(view, false), 0);
            return false;
          }
        }
      })
    ];
  }
  getPath(view) {
    try {
      const path = this.opts.pathForView(view);
      return typeof path === "string" && path.toLowerCase().endsWith(".md") && !path.includes("\\") && !path.includes("\0") && !path.startsWith("/") && !path.split("/").some((part) => [".obsidian", ".git", ".ignis-connector", ".trash"].includes(
        part.toLowerCase()
      )) ? path : null;
    } catch {
      return null;
    }
  }
  observe(view) {
    if (this.disposed)
      return;
    const path = this.getPath(view);
    const oldPath = this.paths.get(view);
    if (oldPath === path)
      return;
    if (oldPath) {
      const old = this.rooms.get(oldPath);
      old?.views.delete(view);
      this.paths.delete(view);
      this.bound.delete(view);
      this.overlays.get(view)?.destroy();
      this.overlays.delete(view);
      queueMicrotask(() => {
        if (view.dom.isConnected && !this.disposed) {
          view.dispatch({ effects: this.compartment.reconfigure([]) });
        }
      });
      if (old && old.views.size === 0 && old.joined) {
        this.clearCausalRepair(old);
        this.sendCursorAway(old);
        this.opts.send({ channel: "collab", type: "leave", path: old.path });
        old.joined = false;
        this.clearPeers(old);
      }
    }
    if (!path)
      return;
    this.paths.set(view, path);
    let room = this.rooms.get(path);
    if (!room) {
      const id2 = this.opts.knownId(path);
      room = newRoom(path, id2);
      room.preJoinBase = view.state.doc.toString();
      this.rooms.set(path, room);
      if (id2)
        void this.hydrate(room, id2);
    }
    room.views.add(view);
    this.refreshPeers(room);
    this.tryAttach(room);
    if (this.online)
      this.join(room);
  }
  forget(view) {
    const path = this.paths.get(view);
    if (!path)
      return;
    this.paths.delete(view);
    this.bound.delete(view);
    this.overlays.get(view)?.destroy();
    this.overlays.delete(view);
    const room = this.rooms.get(path);
    if (!room)
      return;
    room.views.delete(view);
    if (room.views.size === 0 && room.joined) {
      this.clearCausalRepair(room);
      this.sendCursorAway(room);
      this.opts.send({ channel: "collab", type: "leave", path });
      room.joined = false;
      this.clearPeers(room);
    }
  }
  async hydrate(room, id2) {
    if (room.initializing || room.hydrated || this.disposed)
      return;
    room.initializing = true;
    const doc2 = new Doc();
    const text2 = doc2.getText("content");
    const undo2 = new UndoManager(text2, { captureTimeout: 500 });
    const key = [
      "ignis-connector-yjs-v2",
      this.opts.origin(),
      this.opts.vaultId(),
      id2
    ].join("|");
    const persistence = new IndexeddbPersistence(key, doc2);
    room.doc = doc2;
    room.text = text2;
    room.undo = undo2;
    room.persistence = persistence;
    doc2.on("update", (update, origin) => {
      if (origin !== REMOTE && origin !== persistence && room.joined && !room.blocked && this.online) {
        this.sendUpdate(room, update);
      }
      if (room.peers.size)
        this.refreshPeers(room);
    });
    const hydrateTask = async () => {
      try {
        await persistence.whenSynced;
        if (room.wasKnown && await persistence.get("legacy-v1-imported") !== "yes") {
          const legacyKey = [
            "ignis-connector-yjs-v1",
            this.opts.origin(),
            this.opts.vaultId(),
            room.path,
            id2
          ].join("|");
          const oldDoc = new Doc();
          const legacy = new IndexeddbPersistence(legacyKey, oldDoc);
          try {
            await legacy.whenSynced;
            applyUpdate(doc2, encodeStateAsUpdate(oldDoc), REMOTE);
            await persistence.set("legacy-v1-imported", "yes");
          } finally {
            await legacy.destroy();
            oldDoc.destroy();
          }
        }
        if (this.disposed || room.documentId !== id2)
          return;
        room.hydrated = true;
        if (room.wasKnown)
          this.tryAttach(room);
      } catch {
        room.blocked = true;
        this.opts.notify(room.path, "Local Yjs cache unavailable; native text preserved");
      } finally {
        room.initializing = false;
      }
    };
    room.hydration = hydrateTask();
    await room.hydration;
  }
  tryAttach(room) {
    if (room.blocked || !room.hydrated || !room.text)
      return;
    for (const view of room.views) {
      if (this.bound.get(view) === room)
        continue;
      if (view.state.doc.toString() !== room.text.toString()) {
        this.opts.notify(room.path, "Native file and Yjs state differ; review required");
        continue;
      }
      this.bound.set(view, room);
      const extension = [
        yCollab(room.text, null, { undoManager: room.undo }),
        import_state2.Prec.highest(import_view2.keymap.of([
          { key: "Mod-z", run: (v) => this.undoNative(v) },
          { key: "Mod-Shift-z", run: (v) => this.redoNative(v) },
          { key: "Mod-y", run: (v) => this.redoNative(v) },
          ...yUndoManagerKeymap.filter((binding) => !["Mod-z", "Mod-Shift-z", "Mod-y"].includes(binding.key || ""))
        ]))
      ];
      queueMicrotask(() => {
        if (this.disposed || this.paths.get(view) !== room.path || this.bound.get(view) !== room)
          return;
        if (view.state.doc.toString() !== room.text?.toString()) {
          this.bound.delete(view);
          this.opts.notify(room.path, "Editor changed during collaboration setup");
          return;
        }
        view.dispatch({ effects: this.compartment.reconfigure(extension) });
        this.refreshPeers(room);
        this.selectionChanged(view);
      });
    }
  }
  captureLocalUndoIntent(update) {
    const room = this.bound.get(update.view);
    if (!room?.text || !room.undo)
      return;
    if (update.transactions.some((tx2) => tx2.annotation(ySyncAnnotation)))
      return;
    room.redoIntent = null;
    const transactions = update.transactions.filter((tx2) => tx2.docChanged);
    if (transactions.length !== 1 || room.text.toString() !== update.state.doc.toString()) {
      room.undoIntent = null;
      return;
    }
    const changes = [];
    const tx = transactions[0];
    tx.changes.iterChanges((fromA, toA, fromB, toB) => {
      changes.push({ fromB, toB, deleted: tx.startState.doc.sliceString(fromA, toA) });
    });
    const change = changes.length === 1 ? changes[0] : null;
    if (!change || !change.deleted || change.fromB !== change.toB) {
      room.undoIntent = null;
      return;
    }
    const item = room.undo.undoStack.at(-1);
    if (!item)
      return;
    room.undoIntent = {
      stackItem: item,
      deleted: change.deleted,
      // Assoc=0 attaches to the surviving RIGHT-hand character. Unlike
      // a raw offset or the deleted left context, it survives a concurrent
      // replacement of text immediately before the boundary.
      right: createRelativePositionFromTypeIndex(room.text, change.fromB, 0)
    };
  }
  pendingUndoReviews() {
    return [...this.rooms.values()].flatMap((room) => room.undoReview ? [{ ...room.undoReview }] : []);
  }
  dismissUndoReview(path, documentId) {
    const room = this.rooms.get(path);
    if (!room?.undoReview || room.undoReview.documentId !== documentId)
      return false;
    room.undoReview = null;
    return true;
  }
  requestUndoReview(room, operation, deleted, reason) {
    const text2 = room.text?.toString() || "";
    const previous = room.undoReview;
    room.undoReview = {
      path: room.path,
      documentId: room.documentId,
      operation,
      deleted,
      reason,
      context: text2.length <= 240 ? text2 : text2.slice(0, 100) + "\n[\u2026]\n" + text2.slice(-100)
    };
    if (!previous || previous.reason !== reason || previous.deleted !== deleted || previous.operation !== operation) {
      this.opts.notify(
        room.path,
        (operation === "undo" ? "Undo" : "Redo") + " needs review \xB7 open Ignis collaborators to inspect the original text"
      );
    }
  }
  undoNative(view) {
    const room = this.bound.get(view);
    if (!room?.text || !room.doc || !room.undo)
      return false;
    if (room.undoIntent?.manual) {
      const intent2 = room.undoIntent;
      const at = liveBoundary(room.doc, intent2.right);
      if (at === null) {
        this.requestUndoReview(room, "undo", intent2.deleted, "boundary-removed");
        return true;
      }
      room.doc.transact(
        () => room.text.insert(at, intent2.deleted),
        UNDO_BOUNDARY_REPAIR
      );
      room.undoIntent = null;
      room.redoIntent = { deleted: intent2.deleted, right: intent2.right, manual: true };
      return true;
    }
    if (!room.undo.undoStack.length)
      return false;
    const intent = room.undoIntent?.stackItem === room.undo.undoStack.at(-1) ? room.undoIntent : null;
    if (intent && liveBoundary(room.doc, intent.right) === null) {
      this.requestUndoReview(room, "undo", intent.deleted, "boundary-removed");
      return true;
    }
    room.undoIntent = null;
    const insertions = [];
    const observe = (event, transaction) => {
      if (transaction.origin !== room.undo)
        return;
      let at = 0;
      for (const part of event.delta) {
        if (part.retain)
          at += part.retain;
        if (part.insert && typeof part.insert === "string") {
          insertions.push({ at, text: part.insert });
          at += part.insert.length;
        }
      }
    };
    room.text.observe(observe);
    try {
      room.undo.undo();
    } finally {
      room.text.unobserve(observe);
    }
    if (!intent)
      return true;
    const inserted = insertions.length === 1 ? insertions[0] : null;
    if (!inserted || inserted.text !== intent.deleted)
      return true;
    const atRight = liveBoundary(room.doc, intent.right);
    if (atRight === null)
      return true;
    if (inserted.at + inserted.text.length !== atRight) {
      room.doc.transact(() => {
        room.text.delete(inserted.at, inserted.text.length);
        const corrected = liveBoundary(room.doc, intent.right);
        if (corrected !== null)
          room.text.insert(corrected, intent.deleted);
      }, UNDO_BOUNDARY_REPAIR);
      room.redoIntent = { deleted: intent.deleted, right: intent.right };
    }
    return true;
  }
  redoNative(view) {
    const room = this.bound.get(view);
    if (!room?.undo || !room.text || !room.doc)
      return false;
    if (room.redoIntent?.manual) {
      const intent2 = room.redoIntent;
      const atRight = liveBoundary(room.doc, intent2.right);
      const at = atRight === null ? -1 : atRight - intent2.deleted.length;
      if (atRight === null || at < 0 || room.text.toString().slice(at, atRight) !== intent2.deleted) {
        this.requestUndoReview(room, "redo", intent2.deleted, "target-changed");
        return true;
      }
      room.doc.transact(
        () => room.text.delete(at, intent2.deleted.length),
        UNDO_BOUNDARY_REPAIR
      );
      room.undoIntent = {
        stackItem: null,
        deleted: intent2.deleted,
        right: intent2.right,
        manual: true
      };
      room.redoIntent = null;
      return true;
    }
    if (!room.undo.redoStack.length)
      return false;
    const intent = room.redoIntent;
    if (intent && liveBoundary(room.doc, intent.right) === null) {
      this.requestUndoReview(room, "redo", intent.deleted, "boundary-removed");
      return true;
    }
    room.redoIntent = null;
    room.undo.redo();
    if (intent) {
      const atRight = liveBoundary(room.doc, intent.right);
      const at = atRight === null ? -1 : atRight - intent.deleted.length;
      if (atRight !== null && at >= 0 && room.text.toString().slice(at, atRight) === intent.deleted) {
        room.doc.transact(
          () => room.text.delete(at, intent.deleted.length),
          UNDO_BOUNDARY_REPAIR
        );
      }
      const stackItem = room.undo.undoStack.at(-1);
      room.undoIntent = { ...intent, stackItem: stackItem || null, manual: !stackItem };
    }
    return true;
  }
  setComposing(view, state) {
    const path = this.paths.get(view);
    const room = path && this.rooms.get(path);
    if (!room)
      return;
    if (state && !room.composing) {
      const selection = view.state.selection.main;
      room.imeGuard = { from: selection.from, to: selection.to };
      this.publishCursor(room, view);
    }
    room.composing = state || [...room.views].some((v) => v !== view && v.composing);
    if (!room.composing) {
      room.imeGuard = null;
      for (const update of room.waiting.splice(0)) {
        if (room.doc && !room.blocked)
          applyUpdate(room.doc, update, REMOTE);
      }
      room.waitingBytes = 0;
      this.tryAttach(room);
      if (room.pendingHandshake && room.doc && room.joined && !room.blocked) {
        room.pendingHandshake = false;
        this.sendUpdate(room, encodeStateAsUpdate(room.doc));
      }
      this.ensureCausalConvergence(room);
    }
    this.opts.compositionChanged?.(room.path);
  }
  trackImeRange(update) {
    const room = this.bound.get(update.view);
    if (!room?.composing || !room.imeGuard)
      return;
    const previous = room.imeGuard;
    let from2 = update.changes.mapPos(previous.from, -1);
    let to = update.changes.mapPos(previous.to, 1);
    const local = !update.transactions.some((tx) => tx.annotation(ySyncAnnotation));
    if (local)
      update.changes.iterChanges((_a, _b, nextFrom, nextTo) => {
        from2 = Math.min(from2, nextFrom);
        to = Math.max(to, nextTo);
      });
    room.imeGuard = { from: Math.max(0, from2), to: Math.max(from2, to) };
  }
  applyRemoteDuringIme(room, bytes) {
    if (!room.doc)
      return;
    if (!room.composing) {
      applyUpdate(room.doc, bytes, REMOTE);
      return;
    }
    if (!room.imeGuard) {
      this.deferRemote(room, bytes);
      return;
    }
    const candidate = new Doc();
    let delta = null;
    try {
      applyUpdate(candidate, encodeStateAsUpdate(room.doc));
      candidate.getText("content").observe((event) => {
        delta = event.delta;
      });
      applyUpdate(candidate, bytes, REMOTE);
      if (delta === null || independentCompositionDelta(delta, room.imeGuard)) {
        applyUpdate(room.doc, bytes, REMOTE);
      } else {
        this.deferRemote(room, bytes);
      }
    } finally {
      candidate.destroy();
    }
  }
  deferRemote(room, update) {
    if (room.waitingBytes + update.byteLength > MAX_COMPOSITION_BUFFER_BYTES) {
      room.waiting = [];
      room.waitingBytes = 0;
      room.blocked = true;
      if (room.joined)
        this.opts.send({
          channel: "collab",
          type: "leave",
          path: room.path
        });
      room.joined = false;
      this.opts.notify(
        room.path,
        "Remote edits exceeded IME buffer; local draft preserved, restart Connector to reconcile"
      );
      this.opts.compositionChanged?.(room.path);
      return;
    }
    room.waiting.push(update);
    room.waitingBytes += update.byteLength;
    this.opts.compositionChanged?.(room.path);
  }
  join(room) {
    if (!this.online || room.blocked || !room.views.size || this.opts.allowedPath?.(room.path) === false)
      return;
    this.opts.send({
      channel: "collab",
      type: "join",
      path: room.path,
      name: this.opts.displayName?.() || "Native Obsidian"
    });
  }
  hasCausalGap(room) {
    return hasMissingYjsAncestors(room.doc);
  }
  clearCausalRepair(room) {
    if (room.causalRepairTimer !== null) {
      clearTimeout(room.causalRepairTimer);
      room.causalRepairTimer = null;
    }
    room.causalRepairAttempts = 0;
  }
  ensureCausalConvergence(room) {
    if (!this.hasCausalGap(room)) {
      this.clearCausalRepair(room);
      return;
    }
    if (!this.online || !room.joined || room.blocked || room.composing || !room.views.size || room.causalRepairTimer !== null)
      return;
    if (room.causalRepairAttempts >= MAX_CAUSAL_REPAIR_ATTEMPTS) {
      room.blocked = true;
      room.joined = false;
      this.opts.send({ channel: "collab", type: "leave", path: room.path });
      this.opts.notify(
        room.path,
        "Server Yjs ancestry remained incomplete; native draft protected for review"
      );
      return;
    }
    const delay = causalRepairDelay(room.causalRepairAttempts);
    room.causalRepairTimer = setTimeout(() => {
      room.causalRepairTimer = null;
      if (!this.hasCausalGap(room)) {
        this.clearCausalRepair(room);
        return;
      }
      if (!this.online || !room.joined || room.blocked || room.composing)
        return;
      room.causalRepairAttempts++;
      this.join(room);
      this.ensureCausalConvergence(room);
    }, delay);
  }
  clearPeers(room) {
    room.peers.clear();
    room.selfId = null;
    room.lastCursor = null;
    if (room.cursorTimer !== null)
      clearTimeout(room.cursorTimer);
    room.cursorTimer = null;
    this.refreshPeers(room);
  }
  sendCursorAway(room) {
    if (room.cursorTimer !== null)
      clearTimeout(room.cursorTimer);
    room.cursorTimer = null;
    if (room.lastCursor !== null && room.joined && this.online) {
      this.opts.send({
        channel: "collab",
        type: "cursor-away",
        path: room.path,
        documentId: room.documentId || void 0
      });
    }
    room.lastCursor = null;
  }
  selectionChanged(view) {
    const room = this.bound.get(view);
    if (!room)
      return;
    if (room.peers.size)
      this.refreshPeers(room);
    if (!view.hasFocus && !room.composing) {
      if (![...room.views].some((v) => v.hasFocus))
        this.sendCursorAway(room);
      return;
    }
    if (!room.joined || !this.online || room.blocked)
      return;
    if (room.cursorTimer !== null)
      clearTimeout(room.cursorTimer);
    room.cursorTimer = setTimeout(() => {
      room.cursorTimer = null;
      const focused = [...room.views].find((v) => v.hasFocus && this.bound.get(v) === room);
      if (!focused || !room.text || !room.joined || room.blocked || !this.online)
        return;
      this.publishCursor(room, focused);
    }, 65);
  }
  publishCursor(room, view) {
    if (!room.text || !room.joined || !this.online || room.blocked)
      return;
    if (view.state.doc.toString() !== room.text.toString())
      return;
    const selection = view.state.selection;
    const encoded = encodeSelections(room.text, selection.ranges, selection.mainIndex);
    if (!encoded) {
      this.opts.notify(room.path, "Shared cursors allow up to 32 selections; none were truncated");
      return;
    }
    const signature = JSON.stringify([encoded.selections, encoded.mainIndex]);
    if (room.lastCursor === signature)
      return;
    room.lastCursor = signature;
    this.opts.send({
      channel: "collab",
      type: "cursor",
      path: room.path,
      documentId: room.documentId || void 0,
      ...encoded
    });
  }
  refreshPeers(room) {
    for (const view of room.views) {
      if (typeof document === "undefined" || !view.dom || !("nodeType" in view.dom) || view.dom.nodeType !== 1)
        continue;
      let overlay = this.overlays.get(view);
      if (!overlay) {
        overlay = new CursorOverlay(
          view,
          this.opts.mobile === true,
          this.opts.cursorAppearance?.()
        );
        this.overlays.set(view, overlay);
      }
      overlay.set(room.text, [...room.peers.values()]);
    }
  }
  refreshCursorAppearance() {
    const next = this.opts.cursorAppearance?.();
    if (!next)
      return;
    for (const overlay of this.overlays.values())
      overlay.setAppearance(next);
  }
  updateDisplayName() {
    const name = this.opts.displayName?.() || "Native Obsidian";
    for (const room of this.rooms.values()) {
      if (room.joined && !room.blocked && this.online) {
        this.opts.send({
          channel: "collab",
          type: "identity",
          path: room.path,
          documentId: room.documentId || void 0,
          name
        });
      }
    }
  }
  participants(path) {
    const room = path && this.rooms.get(path);
    return room ? [...room.peers.values()].map(({ id: id2, name, color }) => ({ id: id2, name, color })) : [];
  }
  saveState() {
    const active = [...this.rooms.values()].filter((room) => room.views.size > 0);
    return {
      online: this.online,
      active: active.length,
      awaitingServer: active.filter((room) => room.sentSeq > room.savedSeq || room.pendingHandshake).length,
      reconnecting: active.filter((room) => !room.joined && !room.blocked).length,
      blocked: active.filter((room) => room.blocked).length
    };
  }
  blockingPaths() {
    return [...this.rooms.values()].filter((room) => room.blocked && room.views.size > 0).map((room) => room.path);
  }
  jumpToParticipant(path, id2) {
    const room = this.rooms.get(path);
    const peer = room?.peers.get(id2);
    if (!peer || !room?.text)
      return false;
    const choices = resolveSelections(room.text, peer);
    const main = peer.mainIndex ?? 0;
    const head = choices[main]?.head;
    if (head === void 0)
      return false;
    const view = [...room.views].find((item) => item.dom?.isConnected);
    if (!view)
      return false;
    const at = Math.max(0, Math.min(view.state.doc.length, head));
    view.dispatch({ effects: import_view2.EditorView.scrollIntoView(at, { y: "center" }) });
    return true;
  }
  receivePeople(room, people, selfId) {
    room.selfId = selfId;
    room.peers = new Map(sanitizePeers(people, selfId).map((peer) => [peer.id, peer]));
    this.refreshPeers(room);
  }
  connected() {
    this.online = true;
    for (const room of this.rooms.values())
      this.join(room);
  }
  disconnected() {
    this.online = false;
    for (const room of this.rooms.values()) {
      room.joined = false;
      this.clearCausalRepair(room);
      this.clearPeers(room);
      if (room.retryTimer !== null) {
        clearTimeout(room.retryTimer);
        room.retryTimer = null;
      }
    }
  }
  // A native Vault rename changes the locator, not the document. Preserve
  // the in-memory Y.Doc and its generation-scoped IndexedDB history.
  // Rejoin only after the server has acknowledged moving its own Yjs state.
  relocate(oldPath, newPath) {
    const room = this.rooms.get(oldPath);
    if (!room)
      return true;
    if (this.rooms.has(newPath) && this.rooms.get(newPath) !== room) {
      room.blocked = true;
      this.opts.notify(oldPath, "Yjs rename collides with another open document");
      return false;
    }
    if (room.joined) {
      this.sendCursorAway(room);
      this.opts.send({ channel: "collab", type: "leave", path: oldPath });
    }
    room.joined = false;
    this.clearPeers(room);
    this.rooms.delete(oldPath);
    room.path = newPath;
    this.rooms.set(newPath, room);
    for (const view of room.views)
      this.paths.set(view, newPath);
    return true;
  }
  rejoinPath(path) {
    const room = this.rooms.get(path);
    if (room)
      this.join(room);
  }
  sendUpdate(room, update) {
    if (update.byteLength > MAX_UPDATE_BYTES) {
      room.blocked = true;
      if (room.joined)
        this.opts.send({
          channel: "collab",
          type: "leave",
          path: room.path
        });
      room.joined = false;
      this.opts.notify(room.path, "Yjs update exceeds server limit; retained on device");
      return;
    }
    room.sentSeq++;
    this.opts.send({
      channel: "collab",
      type: "update",
      path: room.path,
      seq: room.sentSeq,
      update: encode(update)
    });
  }
  retryDurableSave(room) {
    if (room.retryTimer !== null || room.blocked || !room.joined || !this.online)
      return;
    const delay = Math.min(3e4, 1e3 * 2 ** Math.min(room.retryCount++, 5));
    room.retryTimer = setTimeout(() => {
      room.retryTimer = null;
      if (!this.online || !room.joined || room.blocked || !room.doc)
        return;
      if (room.composing) {
        room.pendingHandshake = true;
        return;
      }
      this.sendUpdate(room, encodeStateAsUpdate(room.doc));
    }, delay);
  }
  async handle(message) {
    if (this.disposed || message.channel !== "collab" || !message.path || this.opts.allowedPath?.(message.path) === false)
      return;
    const room = this.rooms.get(message.path);
    if (!room)
      return;
    if ((message.type === "cursor" || message.type === "presence") && (!room.joined || room.blocked || message.documentId && room.documentId !== message.documentId))
      return;
    if (message.type === "presence") {
      this.receivePeople(room, message.people, room.selfId);
      return;
    }
    if (message.type === "cursor") {
      if (!message.id || message.id === room.selfId)
        return;
      const peer = room.peers.get(message.id);
      if (!peer)
        return;
      Object.assign(peer, sanitizeCursorMessage(message));
      this.refreshPeers(room);
      return;
    }
    if (message.type === "init") {
      if (!message.documentId || !ID_PATTERN.test(message.documentId)) {
        this.opts.notify(room.path, "Invalid server Yjs identity");
        return;
      }
      if (room.documentId && room.documentId !== message.documentId) {
        room.blocked = true;
        room.joined = false;
        this.opts.send({ channel: "collab", type: "leave", path: room.path });
        this.opts.notify(room.path, "Note was replaced; old offline Yjs document preserved");
        return;
      }
      if (!room.documentId)
        room.documentId = message.documentId;
      if (!room.hydrated) {
        if (room.hydration)
          await room.hydration;
        else
          await this.hydrate(room, message.documentId);
        if (!room.hydrated)
          return;
      }
      if (!room.doc || room.blocked)
        return;
      try {
        const remote = decode(message.state);
        const candidate = new Doc();
        applyUpdate(candidate, remote);
        const serverText = candidate.getText("content").toString();
        const localVector = decodeStateVector(encodeStateVector(room.doc));
        const remoteVector = decodeStateVector(encodeStateVector(candidate));
        const unrelated = room.wasKnown && localVector.size > 0 && remoteVector.size > 0 && ![...localVector.keys()].some((clientId) => remoteVector.has(clientId));
        candidate.destroy();
        if (unrelated) {
          room.blocked = true;
          room.joined = false;
          this.opts.send({ channel: "collab", type: "leave", path: room.path });
          this.opts.notify(
            room.path,
            "Yjs lineage mismatch; server history was recreated; native draft preserved"
          );
          return;
        }
        const preJoin = room.text.toString();
        const wasKnownAtJoin = room.wasKnown;
        const expected = wasKnownAtJoin ? preJoin : serverText;
        const views = [...room.views];
        let acceptedPrejoin = null;
        let verifiedAncestor = false;
        const divergentViews = views.filter((view) => view.state.doc.toString() !== expected);
        if (!wasKnownAtJoin && !room.composing && typeof room.preJoinBase === "string") {
          const baseline = this.opts.fileBaseline?.(room.path);
          if (baseline?.generationId === message.documentId && /^[a-f0-9]{64}$/.test(baseline.hash)) {
            const bytes = new TextEncoder().encode(room.preJoinBase);
            const digest = await crypto.subtle.digest("SHA-256", bytes);
            const hash = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
            if (hash === baseline.hash) {
              verifiedAncestor = true;
              const input = views[0]?.state.doc.toString();
              if (input !== void 0 && views.every((view) => view.state.doc.toString() === input)) {
                const result = rebasePrejoinText(room.preJoinBase, input, serverText);
                if (result.kind === "merged")
                  acceptedPrejoin = result.text;
              }
            }
          }
        }
        if (divergentViews.length && acceptedPrejoin === null && !verifiedAncestor) {
          room.blocked = true;
          this.opts.send({ channel: "collab", type: "leave", path: room.path });
          this.opts.notify(room.path, "Native draft differs from Yjs baseline; not merged automatically");
          return;
        }
        if (!wasKnownAtJoin && verifiedAncestor && acceptedPrejoin === null) {
          room.blocked = true;
          this.opts.send({ channel: "collab", type: "leave", path: room.path });
          this.opts.notify(
            room.path,
            "Competing edits to the same original span; native draft retained for review"
          );
          return;
        }
        if (acceptedPrejoin !== null && (this.disposed || room.blocked || room.composing || !room.views.size || views.some((view) => view.state.doc.toString() !== views[0]?.state.doc.toString()))) {
          room.blocked = true;
          this.opts.send({ channel: "collab", type: "leave", path: room.path });
          this.opts.notify(room.path, "Native draft changed during safe rebase; retained for review");
          return;
        }
        if (wasKnownAtJoin) {
          this.tryAttach(room);
          await new Promise((resolve) => queueMicrotask(resolve));
          if ([...room.views].some((view) => this.bound.get(view) !== room)) {
            room.blocked = true;
            this.opts.send({ channel: "collab", type: "leave", path: room.path });
            this.opts.notify(room.path, "Could not safely attach native editor to cached Yjs state");
            return;
          }
        }
        this.receivePeople(
          room,
          message.people,
          typeof message.self?.id === "string" ? message.self.id : null
        );
        this.applyRemoteDuringIme(room, remote);
        if (room.blocked)
          return;
        if (!wasKnownAtJoin && acceptedPrejoin !== null) {
          if (room.text.toString() !== serverText) {
            throw new Error("Server text changed during pre-join reconciliation");
          }
          const delta = deltaForText(serverText, acceptedPrejoin);
          if (acceptedPrejoin !== serverText) {
            room.doc.transact(() => room.text.applyDelta(delta), null);
          }
          for (const view of views) {
            const current = view.state.doc.toString();
            const result = rebasePrejoinText(room.preJoinBase, current, serverText);
            if (!verifiedAncestor || result.kind === "review" || result.text !== acceptedPrejoin) {
              throw new Error("Native edits changed during verified startup; draft kept for review");
            }
            const edits = textEdits(current, acceptedPrejoin);
            if (edits.length) {
              view.dispatch({ changes: edits });
            }
          }
        }
        if (!wasKnownAtJoin) {
          this.tryAttach(room);
          await new Promise((resolve) => queueMicrotask(resolve));
          const attached = [...room.views].every((view) => view.dom.isConnected !== true || this.bound.get(view) === room && view.state.doc.toString() === room.text?.toString());
          if (!attached) {
            room.blocked = true;
            this.opts.send({ channel: "collab", type: "leave", path: room.path });
            this.opts.notify(
              room.path,
              "Editor was not attached to shared history; native draft retained for review"
            );
            return;
          }
        }
        room.joined = true;
        await this.opts.rememberId(room.path, message.documentId);
        room.wasKnown = true;
        for (const view of room.views)
          this.selectionChanged(view);
        if (!room.composing)
          this.sendUpdate(room, encodeStateAsUpdate(room.doc));
        else {
          room.pendingHandshake = true;
          this.opts.notify(room.path, "IME composition: remote merge deferred");
        }
        this.ensureCausalConvergence(room);
      } catch (e) {
        room.blocked = true;
        room.joined = false;
        this.opts.send({ channel: "collab", type: "leave", path: room.path });
        this.opts.notify(room.path, "Could not initialize Yjs: " + String(e));
      }
      return;
    }
    if (message.type === "update" && room.doc && room.joined && !room.blocked) {
      try {
        const bytes = decode(message.update);
        this.applyRemoteDuringIme(room, bytes);
        this.ensureCausalConvergence(room);
      } catch {
        this.opts.notify(room.path, "Invalid remote Yjs update");
      }
    }
    if (message.type === "saved" && Number.isSafeInteger(message.seq)) {
      room.savedSeq = Math.max(room.savedSeq, message.seq);
      room.retryCount = 0;
      if (room.retryTimer !== null) {
        clearTimeout(room.retryTimer);
        room.retryTimer = null;
      }
      if (room.savedSeq >= room.sentSeq) {
        this.opts.notify(room.path, "Server persisted collaborative edits");
      }
    }
    if (message.type === "save-error") {
      this.opts.notify(room.path, message.error || "Server could not persist Yjs state");
      this.retryDurableSave(room);
    } else if (message.type === "error") {
      this.opts.notify(room.path, message.error || "Server rejected Yjs update");
    }
  }
  isManaged(path) {
    const room = this.rooms.get(path);
    return !!room?.views.size;
  }
  hasUnsettled(path) {
    const room = this.rooms.get(path);
    return !!room && (room.sentSeq > room.savedSeq || room.pendingHandshake || room.waiting.length > 0);
  }
  async retireDocument(path) {
    const room = this.rooms.get(path);
    if (!room)
      return;
    if (room.views.size || room.sentSeq > room.savedSeq || room.pendingHandshake || room.waiting.length) {
      throw new Error("Close the old editor and finish pending collaboration writes");
    }
    if (room.joined) {
      this.opts.send({ channel: "collab", type: "leave", path });
      room.joined = false;
    }
    this.clearPeers(room);
    this.rooms.delete(path);
    this.clearCausalRepair(room);
    if (room.retryTimer !== null)
      clearTimeout(room.retryTimer);
    room.retryTimer = null;
    await room.hydration?.catch(() => {
    });
    await room.persistence?.destroy();
    room.undo?.destroy();
    room.doc?.destroy();
  }
  async resetForConnection() {
    this.disconnected();
    const views = [...new Set(
      [...this.rooms.values()].flatMap((room) => [...room.views])
    )];
    for (const view of views) {
      if (view.dom.isConnected) {
        view.dispatch({ effects: this.compartment.reconfigure([]) });
      }
    }
    this.paths.clear();
    this.bound.clear();
    for (const overlay of this.overlays.values())
      overlay.destroy();
    this.overlays.clear();
    for (const room of this.rooms.values()) {
      if (room.retryTimer !== null)
        clearTimeout(room.retryTimer);
      this.clearCausalRepair(room);
      await room.persistence?.destroy().catch(() => {
      });
      room.undo?.destroy();
      room.doc?.destroy();
    }
    this.rooms.clear();
    for (const view of views) {
      if (view.dom.isConnected)
        this.observe(view);
    }
  }
  async dispose() {
    this.disposed = true;
    this.disconnected();
    this.paths.clear();
    this.bound.clear();
    for (const overlay of this.overlays.values())
      overlay.destroy();
    this.overlays.clear();
    for (const room of this.rooms.values()) {
      if (room.retryTimer !== null)
        clearTimeout(room.retryTimer);
      await room.persistence?.destroy().catch(() => {
      });
      room.undo?.destroy();
      room.doc?.destroy();
    }
    this.rooms.clear();
  }
};

// src/conflict-diff.ts
var MAX_LCS_CELLS = 3e5;
var MAX_DIFF_LINES = 1500;
var MAX_INLINE_CHARS = 400;
function splitLines(text2) {
  if (text2 === "")
    return [];
  const normalized = text2.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const lines = normalized.split("\n");
  if (lines.length > 0 && lines[lines.length - 1] === "") {
    lines.pop();
  }
  return lines;
}
function lcsOps(a, b) {
  const m = a.length;
  const n = b.length;
  if (m === 0 && n === 0)
    return [];
  if (m === 0)
    return b.map((_, bIdx) => ({ kind: "add", bIdx }));
  if (n === 0)
    return a.map((_, aIdx) => ({ kind: "del", aIdx }));
  let prefix = 0;
  while (prefix < m && prefix < n && a[prefix] === b[prefix])
    prefix++;
  let suffix = 0;
  while (suffix < m - prefix && suffix < n - prefix && a[m - 1 - suffix] === b[n - 1 - suffix]) {
    suffix++;
  }
  const midA = a.slice(prefix, m - suffix);
  const midB = b.slice(prefix, n - suffix);
  const mm = midA.length;
  const mn = midB.length;
  const result = [];
  for (let i = 0; i < prefix; i++)
    result.push({ kind: "equal", aIdx: i, bIdx: i });
  if (mm === 0) {
    for (let j = 0; j < mn; j++)
      result.push({ kind: "add", bIdx: prefix + j });
  } else if (mn === 0) {
    for (let i = 0; i < mm; i++)
      result.push({ kind: "del", aIdx: prefix + i });
  } else if (mm * mn > MAX_LCS_CELLS) {
    for (let i = 0; i < mm; i++)
      result.push({ kind: "del", aIdx: prefix + i });
    for (let j = 0; j < mn; j++)
      result.push({ kind: "add", bIdx: prefix + j });
  } else {
    const dp = new Int32Array((mm + 1) * (mn + 1));
    const width = mn + 1;
    for (let i2 = mm - 1; i2 >= 0; i2--) {
      for (let j2 = mn - 1; j2 >= 0; j2--) {
        if (midA[i2] === midB[j2]) {
          dp[i2 * width + j2] = dp[(i2 + 1) * width + (j2 + 1)] + 1;
        } else {
          const down = dp[(i2 + 1) * width + j2];
          const right = dp[i2 * width + (j2 + 1)];
          dp[i2 * width + j2] = down >= right ? down : right;
        }
      }
    }
    let i = 0;
    let j = 0;
    while (i < mm && j < mn) {
      if (midA[i] === midB[j]) {
        result.push({ kind: "equal", aIdx: prefix + i, bIdx: prefix + j });
        i++;
        j++;
      } else if (dp[(i + 1) * width + j] >= dp[i * width + (j + 1)]) {
        result.push({ kind: "del", aIdx: prefix + i });
        i++;
      } else {
        result.push({ kind: "add", bIdx: prefix + j });
        j++;
      }
    }
    while (i < mm) {
      result.push({ kind: "del", aIdx: prefix + i });
      i++;
    }
    while (j < mn) {
      result.push({ kind: "add", bIdx: prefix + j });
      j++;
    }
  }
  for (let s = 0; s < suffix; s++) {
    result.push({ kind: "equal", aIdx: m - suffix + s, bIdx: n - suffix + s });
  }
  return result;
}
function tokenizeInline(line) {
  const tokens = line.match(/(\s+|[A-Za-z0-9_]+|[^\sA-Za-z0-9_])/g);
  return tokens || [];
}
function coalesceSpans(spans) {
  const out = [];
  for (const span of spans) {
    if (!span.text)
      continue;
    const prev = out[out.length - 1];
    if (prev && prev.kind === span.kind)
      prev.text += span.text;
    else
      out.push({ ...span });
  }
  return out;
}
function computeInlineDiff(oldLine, newLine) {
  if (oldLine === newLine) {
    return {
      oldSpans: [{ kind: "equal", text: oldLine }],
      newSpans: [{ kind: "equal", text: newLine }]
    };
  }
  if (oldLine.length > MAX_INLINE_CHARS || newLine.length > MAX_INLINE_CHARS) {
    return {
      oldSpans: [{ kind: "del", text: oldLine }],
      newSpans: [{ kind: "add", text: newLine }]
    };
  }
  const a = tokenizeInline(oldLine);
  const b = tokenizeInline(newLine);
  if (a.length * b.length > 4e4) {
    return {
      oldSpans: [{ kind: "del", text: oldLine }],
      newSpans: [{ kind: "add", text: newLine }]
    };
  }
  const ops = lcsOps(a, b);
  const oldSpans = [];
  const newSpans = [];
  for (const op of ops) {
    if (op.kind === "equal") {
      oldSpans.push({ kind: "equal", text: a[op.aIdx] });
      newSpans.push({ kind: "equal", text: b[op.bIdx] });
    } else if (op.kind === "del") {
      oldSpans.push({ kind: "del", text: a[op.aIdx] });
    } else {
      newSpans.push({ kind: "add", text: b[op.bIdx] });
    }
  }
  return {
    oldSpans: coalesceSpans(oldSpans),
    newSpans: coalesceSpans(newSpans)
  };
}
function attachInlineDiffs(ops) {
  let i = 0;
  while (i < ops.length) {
    if (ops[i].kind !== "del") {
      i++;
      continue;
    }
    const delStart = i;
    while (i < ops.length && ops[i].kind === "del")
      i++;
    const addStart = i;
    while (i < ops.length && ops[i].kind === "add")
      i++;
    const delCount = addStart - delStart;
    const addCount = i - addStart;
    const pairs = Math.min(delCount, addCount);
    for (let k = 0; k < pairs; k++) {
      const delOp = ops[delStart + k];
      const addOp = ops[addStart + k];
      const { oldSpans, newSpans } = computeInlineDiff(delOp.text, addOp.text);
      delOp.inline = oldSpans;
      addOp.inline = newSpans;
    }
  }
}
function buildHunks(ops, contextLines) {
  if (ops.length === 0)
    return [];
  const changeIndices = [];
  for (let i = 0; i < ops.length; i++) {
    if (ops[i].kind !== "equal")
      changeIndices.push(i);
  }
  if (changeIndices.length === 0)
    return [];
  const ranges = [];
  for (const idx of changeIndices) {
    const start = Math.max(0, idx - contextLines);
    const end = Math.min(ops.length - 1, idx + contextLines);
    const prev = ranges[ranges.length - 1];
    if (prev && start <= prev.end + 1) {
      prev.end = Math.max(prev.end, end);
    } else {
      ranges.push({ start, end });
    }
  }
  let prevEnd = -1;
  return ranges.map((range) => {
    const lines = ops.slice(range.start, range.end + 1);
    const firstOld = lines.find((l) => l.oldLine !== null)?.oldLine ?? 1;
    const firstNew = lines.find((l) => l.newLine !== null)?.newLine ?? 1;
    const oldCount = lines.filter((l) => l.oldLine !== null).length;
    const newCount = lines.filter((l) => l.newLine !== null).length;
    const oldStart = oldCount === 0 ? Math.max(0, firstOld - 1) : firstOld;
    const newStart = newCount === 0 ? Math.max(0, firstNew - 1) : firstNew;
    const hiddenBefore = range.start - (prevEnd + 1);
    prevEnd = range.end;
    return {
      header: `@@ -${oldStart},${oldCount} +${newStart},${newCount} @@`,
      oldStart,
      oldCount,
      newStart,
      newCount,
      lines,
      hiddenBefore
    };
  });
}
function buildSplitRows(ops) {
  const rows = [];
  let i = 0;
  while (i < ops.length) {
    const op = ops[i];
    if (op.kind === "equal") {
      rows.push({ left: op, right: op });
      i++;
      continue;
    }
    const dels = [];
    const adds = [];
    while (i < ops.length && ops[i].kind === "del") {
      dels.push(ops[i]);
      i++;
    }
    while (i < ops.length && ops[i].kind === "add") {
      adds.push(ops[i]);
      i++;
    }
    const maxLen = Math.max(dels.length, adds.length);
    for (let k = 0; k < maxLen; k++) {
      rows.push({
        left: k < dels.length ? dels[k] : null,
        right: k < adds.length ? adds[k] : null
      });
    }
  }
  return rows;
}
function computeConflictDiff(remoteText, localText, contextLines = 3) {
  const remoteRaw = splitLines(remoteText);
  const localRaw = splitLines(localText);
  const truncated = remoteRaw.length > MAX_DIFF_LINES || localRaw.length > MAX_DIFF_LINES;
  const remoteLines = truncated ? remoteRaw.slice(0, MAX_DIFF_LINES) : remoteRaw;
  const localLines = truncated ? localRaw.slice(0, MAX_DIFF_LINES) : localRaw;
  const raw = lcsOps(remoteLines, localLines);
  const ops = [];
  let oldLine = 1;
  let newLine = 1;
  let additions = 0;
  let deletions = 0;
  let unchanged = 0;
  for (const step of raw) {
    if (step.kind === "equal") {
      ops.push({ kind: "equal", text: remoteLines[step.aIdx], oldLine, newLine });
      oldLine++;
      newLine++;
      unchanged++;
    } else if (step.kind === "del") {
      ops.push({ kind: "del", text: remoteLines[step.aIdx], oldLine, newLine: null });
      oldLine++;
      deletions++;
    } else {
      ops.push({ kind: "add", text: localLines[step.bIdx], oldLine: null, newLine });
      newLine++;
      additions++;
    }
  }
  attachInlineDiffs(ops);
  const hunks = buildHunks(ops, Math.max(0, contextLines));
  return {
    ops,
    hunks,
    stats: {
      additions,
      deletions,
      unchanged,
      hunks: hunks.length,
      identical: !truncated && additions === 0 && deletions === 0,
      truncated
    }
  };
}

// src/display-name.ts
var DISPLAY_NAME_LIMIT = 40;
function normalizeDisplayName(input) {
  return input.replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g, "").trim().slice(0, DISPLAY_NAME_LIMIT);
}
function effectiveDisplayName(name, deviceId) {
  return normalizeDisplayName(name) || "Obsidian " + (deviceId ? deviceId.slice(0, 6) : "Native");
}

// src/pending.ts
function sameIdentity(file, operation) {
  return file.fileId === operation.fileId && file.generationId === operation.generationId;
}
function localPaths(state) {
  const paths = new Map(Object.entries(state.baselines));
  for (const operation of state.pending) {
    const identity = paths.get(operation.path);
    if (!identity || !sameIdentity(identity, operation))
      continue;
    paths.delete(operation.path);
    if (operation.type === "rename" && operation.toPath) {
      paths.set(operation.toPath, identity);
    }
  }
  return paths;
}
function queueRename(state, oldPath, newPath, opId) {
  if (!oldPath || !newPath || oldPath === newPath)
    return false;
  const paths = localPaths(state);
  const identity = paths.get(oldPath);
  if (!identity || paths.has(newPath))
    return false;
  state.pending.push({
    opId,
    type: "rename",
    path: oldPath,
    toPath: newPath,
    fileId: identity.fileId,
    generationId: identity.generationId,
    baseHash: identity.hash
  });
  return true;
}
function queueDelete(state, path, opId) {
  const identity = localPaths(state).get(path);
  if (!identity)
    return false;
  state.pending.push({
    opId,
    type: "delete",
    path,
    fileId: identity.fileId,
    generationId: identity.generationId,
    baseHash: identity.hash
  });
  return true;
}
function acknowledgePending(state, received) {
  const index = state.pending.findIndex((item) => item.opId === received.opId);
  const pending = state.pending[index];
  if (!pending || !Number.isSafeInteger(received.seq) || received.seq < 1 || pending.fileId !== received.fileId || pending.generationId !== received.generationId || pending.opId !== received.opId || pending.type !== received.type || pending.path !== received.path || pending.type === "rename" && pending.toPath !== received.toPath) {
    throw new Error("Server acknowledged a different queued operation");
  }
  const tracked = state.baselines[pending.path];
  if (!tracked || !sameIdentity(tracked, pending)) {
    throw new Error("Confirmed file baseline does not match queued operation");
  }
  if (pending.type === "rename" && !pending.toPath) {
    throw new Error("Rename has no destination");
  }
  if (pending.type === "rename" && state.baselines[pending.toPath]) {
    throw new Error("Rename destination already has a confirmed identity");
  }
  delete state.baselines[pending.path];
  if (pending.type === "rename") {
    state.baselines[pending.toPath] = {
      ...tracked,
      hash: received.hash ?? tracked.hash,
      generationId: received.generationId
    };
  }
  state.pending.splice(index, 1);
  return pending;
}

// src/writes.ts
function stageWrite(pending, request) {
  if (!/^[A-Za-z0-9_-]{8,128}$/.test(request.opId) || !["create", "modify"].includes(request.type) || !request.path || !/^[a-f0-9]{64}$/.test(request.localHash) || typeof request.content === "string" === (typeof request.contentBase64 === "string")) {
    throw new Error("Invalid staged write");
  }
  const existing = pending.find((item) => item.path === request.path);
  if (existing)
    return existing;
  pending.push({ ...request });
  return request;
}
function acknowledgeWrite(pending, receipt) {
  const index = pending.findIndex((item) => item.opId === receipt.opId);
  const staged = pending[index];
  if (!staged || receipt.opId !== staged.opId || receipt.type !== staged.type || receipt.path !== staged.path || typeof receipt.fileId !== "string" || typeof receipt.generationId !== "string" || !Number.isSafeInteger(receipt.seq) || receipt.seq < 1 || receipt.hash !== staged.localHash) {
    throw new Error("Server acknowledged a different staged write");
  }
  pending.splice(index, 1);
  return staged;
}

// src/reconcile.ts
function retainDeletionProofs(known, tracked, changes) {
  const proofs = {};
  for (const [name, base] of Object.entries(tracked)) {
    const old = known[name];
    if (old && old.fileId === base.fileId && old.generationId === base.generationId)
      proofs[name] = old;
  }
  for (const change of changes) {
    const base = tracked[change.path];
    if (change.type === "delete" && base && change.fileId === base.fileId && change.generationId === base.generationId && (!proofs[change.path] || proofs[change.path].seq < change.seq)) {
      proofs[change.path] = {
        seq: change.seq,
        fileId: change.fileId,
        generationId: change.generationId
      };
    }
  }
  return proofs;
}
function classifyAbsence(path, baseline, currentRemotePaths, changes) {
  if (currentRemotePaths.has(path))
    return "present";
  const deleted = changes.some(
    (change) => change.type === "delete" && change.path === path && change.fileId === baseline.fileId && change.generationId === baseline.generationId
  );
  return deleted ? "tombstone" : "unverified";
}
function classifySnapshotAbsence(path, current, atManifest, currentRemotePaths, changes, proof) {
  if (!atManifest || atManifest.fileId !== current.fileId || atManifest.generationId !== current.generationId || atManifest.hash !== current.hash || atManifest.revision !== current.revision)
    return "post-snapshot";
  if (currentRemotePaths.has(path))
    return "present";
  if (proof?.fileId === atManifest.fileId && proof.generationId === atManifest.generationId)
    return "tombstone";
  return classifyAbsence(path, atManifest, currentRemotePaths, changes);
}
async function readChangesThrough(start, through, fetchPage) {
  if (!Number.isSafeInteger(start) || start < 0 || !Number.isSafeInteger(through) || through < start) {
    throw new Error("Invalid journal range");
  }
  const result = [];
  let cursor = start;
  for (let page = 0; cursor < through && page < 100; page++) {
    const response = await fetchPage(cursor, 500);
    if (!response || !Array.isArray(response.changes) || !Number.isSafeInteger(response.vaultSeq) || response.vaultSeq < through) {
      throw new Error("Server returned an incomplete journal");
    }
    const batch = response.changes.filter(
      (change) => Number.isSafeInteger(change.seq) && change.seq > cursor && change.seq <= through
    );
    if (!batch.length)
      throw new Error("Journal cursor cannot advance");
    for (const change of batch) {
      if (change.seq !== cursor + 1) {
        throw new Error("Gap in server change journal");
      }
      result.push(change);
      cursor = change.seq;
    }
  }
  if (cursor !== through)
    throw new Error("Change journal exceeds preview replay limit");
  return result;
}

// src/connection-setup.ts
var TOKEN = /^ignis_dev_[A-Za-z0-9_-]{43}$/;
var VAULT_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,127}$/;
async function scopedSecretId(scope) {
  if (!scope || scope.length > 2048)
    throw new Error("Invalid Vault scope");
  const data = new TextEncoder().encode(scope);
  const digest = await crypto.subtle.digest("SHA-256", data);
  const hex = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  return "ignis-connector-vault-" + hex.slice(0, 40);
}
function parseJoinLink(raw) {
  const input = raw.trim();
  let url;
  try {
    url = new URL(input);
  } catch {
    throw new Error("Paste a complete Ignis HTTPS connection link.");
  }
  if (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) || url.username || url.password || url.search || url.hash) {
    throw new Error("Use an HTTPS Ignis link without credentials or extra parameters.");
  }
  const matches = /^\/join\/([A-Za-z0-9._%-]+)\/?$/.exec(url.pathname);
  if (url.pathname !== "/" && !matches) {
    throw new Error("Paste the server address or an Ignis /join/VaultID link.");
  }
  let vaultId = "";
  if (matches) {
    try {
      vaultId = decodeURIComponent(matches[1]);
    } catch {
      throw new Error("Invalid Vault ID in connection link.");
    }
    if (!VAULT_ID.test(vaultId))
      throw new Error("Invalid Vault ID in connection link.");
  }
  return { origin: url.origin, vaultId };
}
function normalizeOrigin(raw) {
  const input = raw.trim();
  if (!input)
    throw new Error("Enter your Ignis server URL first.");
  let url;
  try {
    url = new URL(input);
  } catch {
    throw new Error("Enter a complete URL, including https://.");
  }
  if (url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
    throw new Error("Use only the HTTPS server address, including its port; no extra path.");
  }
  return url.origin;
}
function validateConnection(draft, existingToken = "", allowTailnet = false) {
  const link = parseJoinLink(draft.serverUrl);
  const origin = link.origin;
  const vaultId = link.vaultId || draft.vaultId.trim();
  if (!vaultId)
    throw new Error("Enter the Vault ID provided by your server.");
  if (!VAULT_ID.test(vaultId)) {
    throw new Error("The Vault ID can contain letters, numbers, dots, hyphens and underscores.");
  }
  const token = draft.token.trim() || existingToken;
  if (!token && !allowTailnet)
    throw new Error("Paste your device token to connect.");
  if (token && !TOKEN.test(token)) {
    throw new Error("This is not an Ignis device token. It must start with ignis_dev_.");
  }
  return { origin, vaultId, token, scope: origin + "|" + vaultId };
}
function sessionError(status, body, expectedVaultId) {
  if (status === 401 || status === 403) {
    return "Device not authorized for this Vault. Check the Vault ID and device token together.";
  }
  if (status === 404) {
    return "Sync API not found. Check the full server address and port, and confirm that the Vault ID exists.";
  }
  if (status === 502 || status === 503 || status === 504) {
    return "The HTTPS gateway cannot reach Ignis. Check that the Mac server is running.";
  }
  if (status !== 200) {
    return "Ignis returned HTTP " + status + ". Check the server address and try again.";
  }
  const data = body;
  if (data?.vaultId !== expectedVaultId || typeof data?.deviceId !== "string" || !data.deviceId) {
    return "The server confirmed a different Vault or returned an invalid device identity.";
  }
  return null;
}

// ../../packages/server-core/src/vault-upload-path.ts
function uniqueUploadPath(vault, folderPath, fileName) {
  const name = String(fileName || "").split(/[\\/]/).pop();
  if (!name || name === "." || name === "..") {
    throw new Error("Invalid upload filename");
  }
  const dot = name.lastIndexOf(".");
  const stem = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : "";
  const normalizedFolder = String(folderPath || "").replace(/^\/+|\/+$/g, "");
  const pathFor = (candidate) => normalizedFolder ? `${normalizedFolder}/${candidate}` : candidate;
  const initial = pathFor(name);
  if (!vault.getAbstractFileByPath(initial))
    return initial;
  for (let i = 1; i <= 9999; i++) {
    const candidate = pathFor(`${stem} (${i})${ext}`);
    if (!vault.getAbstractFileByPath(candidate))
      return candidate;
  }
  throw new Error("No available filename for this upload");
}

// ../../packages/server-core/src/mobile-ui-copy.ts
function mobileUiLanguage(storage = typeof localStorage === "undefined" ? null : localStorage, systemLanguage = typeof navigator === "undefined" ? "en" : navigator.language) {
  let configured = null;
  try {
    configured = storage?.getItem("language") || null;
  } catch {
  }
  return /^ja(?:-|$)/i.test(configured || systemLanguage || "en") ? "ja" : "en";
}
var strings = {
  ja: {
    status: "\u63A5\u7D9A\u30FB\u540C\u671F",
    upload: "\u30D5\u30A1\u30A4\u30EB\u8FFD\u52A0",
    chooseFile: "\u30D5\u30A1\u30A4\u30EB\u3092\u9078\u3076",
    people: "\u53C2\u52A0\u8005\u30FB\u8868\u793A\u540D",
    openPeople: "\u8A73\u7D30\u3092\u958B\u304F",
    rename: "\u30D5\u30A1\u30A4\u30EB\u540D\u3092\u5909\u66F4",
    noNote: "\u73FE\u5728\u30CE\u30FC\u30C8\u306F\u958B\u3044\u3066\u3044\u307E\u305B\u3093",
    openActions: "\u63A5\u7D9A\u72B6\u614B\u30FB\u30D5\u30A1\u30A4\u30EB\u8FFD\u52A0\u30FB\u53C2\u52A0\u8005\u3092\u958B\u304F",
    connecting: "\u63A5\u7D9A\u4E2D\u2026",
    joining: "\u540C\u671F\u63A5\u7D9A\u4E2D\u2026",
    offline: "\u30AA\u30D5\u30E9\u30A4\u30F3",
    unconfigured: "\u672A\u63A5\u7D9A",
    syncing: "\u540C\u671F\u4E2D\u2026",
    synced: "\u540C\u671F\u6E08\u307F",
    serverConnected: "\u30B5\u30FC\u30D0\u30FC\u63A5\u7D9A",
    attention: "\u8981\u78BA\u8A8D"
  },
  en: {
    status: "Connection & sync",
    upload: "Add files",
    chooseFile: "Choose files",
    people: "Participants & display name",
    openPeople: "View details",
    rename: "Rename file",
    noNote: "No note open",
    openActions: "Open connection, files & participants",
    connecting: "Connecting\u2026",
    joining: "Connecting to note\u2026",
    offline: "Offline",
    unconfigured: "Not connected",
    syncing: "Syncing\u2026",
    synced: "Synced",
    serverConnected: "Server connected",
    attention: "Needs attention"
  }
};
function mobileUiCopy(language = mobileUiLanguage()) {
  return strings[language] || strings.en;
}

// src/mobile-controls.ts
function nativeConnectionState(message, configured, socketOpen, language = "ja") {
  const t = mobileUiCopy(language);
  if (/revoked|rejected|unauthoriz|denied|not allowed|not available|error|failed|need.s? review|conflict|blocked|Undo\/Redo \d+件を確認|server history|sync paused|server update required|journal identity/i.test(message)) {
    return { kind: "error", label: t.attention };
  }
  if (!configured)
    return { kind: "offline", label: t.unconfigured };
  if (!socketOpen)
    return { kind: "offline", label: t.offline };
  if (/IME not confirmed|IME未確定|変換未確定/i.test(message)) {
    return { kind: "syncing", label: language === "ja" ? /peer edit waiting|競合保留/i.test(message) ? "\u7AF6\u5408\u4FDD\u7559\u4E2D\u30FBIME\u672A\u78BA\u5B9A" : "IME\u5909\u63DB\u4E2D\u30FB\u672A\u78BA\u5B9A" : /peer edit waiting/i.test(message) ? "Peer edit waiting \xB7 IME draft" : "Converting \xB7 not confirmed" };
  }
  if (/device token not saved/i.test(message)) {
    return { kind: "syncing", label: language === "ja" ? "\u8A8D\u8A3C\u672A\u4FDD\u5B58\u30FB\u518D\u63A5\u7D9A\u304C\u5FC5\u8981" : "Session only \xB7 token not saved" };
  }
  if (/syncing|pending|waiting|offline|reconnect|awaiting/i.test(message)) {
    return { kind: "syncing", label: t.syncing };
  }
  if (/^Synced · server acknowledged$/i.test(message)) {
    return { kind: "connected", label: t.synced };
  }
  return { kind: "connected", label: t.serverConnected };
}
async function importNativeFiles(vault, files, isSafePath, maxFileBytes = 4 * 1024 * 1024) {
  let imported = 0;
  let failed = 0;
  let tooLarge = 0;
  for (const file of files) {
    if (!Number.isFinite(file.size) || file.size > maxFileBytes) {
      tooLarge++;
      continue;
    }
    try {
      const path = uniqueUploadPath(vault, vault.getRoot().path, file.name);
      if (!isSafePath(path)) {
        failed++;
        continue;
      }
      await vault.createBinary(path, await file.arrayBuffer());
      imported++;
    } catch {
      failed++;
    }
  }
  return { imported, failed, tooLarge };
}

// src/connection-close.ts
function classifySyncSocketClose(code, reason) {
  if (code === 4001) {
    return { terminal: true, status: "Vault is not available on this server" };
  }
  if (code === 4003) {
    const status = reason === "Origin not allowed" ? "Obsidian app origin not allowed by server" : reason === "Tailnet identity not authorized" ? "Tailnet identity not authorized for this Vault" : reason === "Sync authorization failed" ? "Device token rejected or revoked" : "Realtime connection denied by server";
    return { terminal: true, status };
  }
  if (code === 4002) {
    return { terminal: false, status: "Vault changed \xB7 reconnecting" };
  }
  return { terminal: false, status: "Offline \xB7 local Vault retained" };
}

// src/credential-persistence.ts
async function persistScopedDeviceCredential(store, secretId, token) {
  if (!store?.setSecret)
    return "session-only";
  const backend = store.adapter;
  if (backend && typeof backend.save === "function" && typeof backend.load === "function" && store.secrets && typeof store.secrets === "object") {
    try {
      const proposed = { ...store.secrets, [secretId]: token };
      await backend.save(proposed);
      const restored = await backend.load();
      if (restored?.[secretId] !== token)
        return "session-only";
      await store.setSecret(secretId, token);
      return "verified";
    } catch {
      return "session-only";
    }
  }
  try {
    await store.setSecret(secretId, token);
    return "unverified";
  } catch {
    return "session-only";
  }
}

// src/binary-quiescence.ts
function sameStamp(a, b) {
  return !!a && !!b && Number.isFinite(a.size) && Number.isFinite(a.mtime) && a.size === b.size && a.mtime === b.mtime;
}
function sameBytes(a, b) {
  if (a.byteLength !== b.byteLength)
    return false;
  for (let i = 0; i < a.byteLength; i++) {
    if (a[i] !== b[i])
      return false;
  }
  return true;
}
async function readQuiescentBinary(options) {
  const firstStart = await options.stat();
  if (!firstStart || firstStart.size > options.maxBytes || firstStart.size < 0)
    return null;
  const first = await options.read();
  const firstEnd = await options.stat();
  if (first.byteLength !== firstStart.size || !sameStamp(firstStart, firstEnd))
    return null;
  await options.wait();
  const secondStart = await options.stat();
  if (!sameStamp(firstEnd, secondStart))
    return null;
  const second = await options.read();
  const secondEnd = await options.stat();
  if (second.byteLength !== secondStart.size || !sameStamp(secondStart, secondEnd) || !sameBytes(first, second)) {
    return null;
  }
  return second;
}

// src/operation-replay.ts
var SyncHttpError = class extends Error {
  constructor(status, code) {
    super("Ignis Sync HTTP " + status + (code ? " (" + code + ")" : ""));
    this.status = status;
    this.code = code;
    this.name = "SyncHttpError";
  }
};
var REVIEWABLE = /* @__PURE__ */ new Set([
  "BASE_MISMATCH",
  "GENERATION_MISMATCH",
  "CREATE_CONFLICT",
  "DESTINATION_EXISTS",
  "RECOVERY_BLOCKED",
  "COLLABORATIVE_FILE_OPERATION_CONFLICT",
  "COLLABORATIVE_WRITE_CONFLICT"
]);
function isReviewableConflict(error) {
  return error instanceof SyncHttpError && error.status === 409 && REVIEWABLE.has(error.code);
}
function pendingDependent(a, b) {
  if (a.fileId === b.fileId)
    return true;
  const aPaths = [a.path, a.toPath].filter((v) => !!v);
  const bPaths = [b.path, b.toPath].filter((v) => !!v);
  return aPaths.some((path) => bPaths.includes(path));
}

// ../../packages/server-core/src/mobile-navbar.ts
function mountMobileNavbarAction(action, doc2 = document) {
  const attach = () => {
    const navbar = doc2.querySelector(".mobile-navbar .mobile-navbar-actions");
    const editing = doc2.querySelector(".mobile-toolbar .mobile-toolbar-options-list");
    const useEditing = Boolean(editing && (doc2.body.classList.contains("mod-toolbar-open") || !navbar));
    const target = useEditing ? editing : navbar;
    if (!target || action.parentElement === target)
      return;
    action.classList.toggle("mobile-navbar-action", !useEditing);
    action.classList.toggle("mobile-toolbar-option", useEditing);
    if (useEditing) {
      target.prepend(action);
    } else {
      target.appendChild(action);
    }
  };
  const observer = new MutationObserver(attach);
  observer.observe(doc2.body, { childList: true, subtree: true });
  const modeObserver = new MutationObserver(attach);
  modeObserver.observe(doc2.body, { attributes: true, attributeFilter: ["class"] });
  attach();
  return () => {
    observer.disconnect();
    modeObserver.disconnect();
    action.remove();
  };
}

// src/main.ts
var import_content_scope2 = __toESM(require_content_scope());

// src/sharing-settings.ts
var import_content_scope = __toESM(require_content_scope());
var import_media_bypass = __toESM(require_media_bypass());
function formatLocalBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0)
    return "0 B";
  if (bytes < 1024)
    return Math.floor(bytes) + " B";
  const units = ["KiB", "MiB", "GiB", "TiB"];
  let value = bytes;
  let index = -1;
  do {
    value /= 1024;
    index += 1;
  } while (value >= 1024 && index < units.length - 1);
  return value.toFixed(1) + " " + units[index];
}
function effectiveContentScope(serverScope, deviceScope) {
  if (serverScope === "markdown-only" || deviceScope === "markdown-only") {
    return "markdown-only";
  }
  return "all";
}
function effectiveMediaBypassExtensions(serverScope, deviceScope, serverExtensions = [], selectedExtensions = []) {
  const offered = (0, import_media_bypass.normalizeMediaBypassExtensions)(serverExtensions);
  const selected = (0, import_media_bypass.normalizeMediaBypassExtensions)(selectedExtensions);
  if (deviceScope !== "markdown-only")
    return offered;
  return selected.filter((extension) => serverScope === "all" || offered.includes(extension));
}
function sharingSummary(files, serverScope, deviceScope, pending = [], pendingWrites = [], serverBypassExtensions = [], deviceBypassExtensions = [], explicitLocalOnlyPaths = []) {
  const deviceOnly = new Set(explicitLocalOnlyPaths);
  const effective = effectiveContentScope(serverScope, deviceScope);
  const effectiveBypass = effectiveMediaBypassExtensions(
    serverScope,
    deviceScope,
    serverBypassExtensions,
    deviceBypassExtensions
  );
  const policy = (0, import_content_scope.createContentScope)(effective, effectiveBypass);
  let sharedFiles = 0;
  let localOnlyFiles = 0;
  let oversizedFiles = 0;
  let localOnlyBytes = 0;
  for (const file of files) {
    const bytes = Math.max(0, Number(file.stat?.size) || 0);
    if (!deviceOnly.has(file.path) && policy.allowsPath(file.path) && bytes <= 4 * 1024 * 1024) {
      sharedFiles += 1;
    } else if ((0, import_content_scope.createContentScope)("all").allowsPath(file.path)) {
      localOnlyFiles += 1;
      localOnlyBytes += bytes;
      if (bytes > 4 * 1024 * 1024)
        oversizedFiles += 1;
    }
  }
  const blockedQueued = [...pending, ...pendingWrites].filter(
    (item) => deviceOnly.has(item.path) || !policy.allowsPath(item.path) || item.toPath !== void 0 && (deviceOnly.has(item.toPath) || !policy.allowsPath(item.toPath))
  ).length;
  return {
    serverScope,
    deviceScope,
    effective,
    effectiveBypass,
    sharedFiles,
    localOnlyFiles,
    localOnlyBytes,
    oversizedFiles,
    pendingOperations: pending.length + pendingWrites.length,
    blockedQueued
  };
}

// src/main.ts
var import_media_bypass2 = __toESM(require_media_bypass());

// src/connection-recovery.ts
function connectionRecoveryLabel(state, settings) {
  if (state.ready) {
    return "Connected to " + state.vaultId + (settings.authMode === "tailnet" ? " \xB7 Tailscale" : " \xB7 Device token");
  }
  if (state.vaultId && settings.serverUrl) {
    if (settings.authMode === "device") {
      return "Previously connected to " + state.vaultId + ". This device needs its verified token again after restart. Open Advanced: Vault ID or device-token connection, paste the device token and select Connect and verify. Your local notes are retained.";
    }
    return "Previously connected to " + state.vaultId + ". Reconnect through your trusted Tailscale identity. Your local notes are retained.";
  }
  return "Not connected. Paste your Ignis invite link to start.";
}

// src/migration.ts
var HEX64 = /^[0-9a-f]{64}$/;
var SAFE_ID = /^[A-Za-z0-9_-]{1,128}$/;
function trimToByteLength(input, maxBytes) {
  const encoder = new TextEncoder();
  let output = "";
  let used = 0;
  for (const char of input) {
    const length2 = encoder.encode(char).byteLength;
    if (used + length2 > maxBytes)
      break;
    output += char;
    used += length2;
  }
  return output;
}
function migrationVersionPath(original, role, identity, digest, ordinal = 0) {
  if (!original || original.includes("\\") || original.startsWith("/") || original.split("/").some((part) => !part || part === "." || part === "..") || !HEX64.test(digest) || !SAFE_ID.test(identity) || !Number.isSafeInteger(ordinal) || ordinal < 0 || ordinal > 99) {
    throw new Error("Invalid migration filename");
  }
  const slash = original.lastIndexOf("/");
  const parent = slash < 0 ? "" : original.slice(0, slash + 1);
  const filename = original.slice(slash + 1);
  const dot = filename.lastIndexOf(".");
  const extension = dot > 0 ? filename.slice(dot) : "";
  const stem = dot > 0 ? filename.slice(0, dot) : filename;
  const suffix = " (Ignis " + role + " " + identity.slice(0, 12) + " " + digest.slice(0, 12) + (ordinal ? "-" + ordinal : "") + ")";
  const allowance = 230 - new TextEncoder().encode(suffix + extension).byteLength;
  if (allowance < 1)
    throw new Error("Migration filename is too long");
  const shortStem = trimToByteLength(stem, allowance) || "note";
  const result = parent + shortStem + suffix + extension;
  if (new TextEncoder().encode(result).byteLength > 2048) {
    throw new Error("Migration path is too long");
  }
  return result;
}
function isMigrationRecordCurrent(record, scope, sourceHash, remote) {
  return !!record && record.scope === scope && record.sourceHash === sourceHash && record.remoteHash === (remote?.hash ?? null) && record.remoteFileId === (remote?.fileId ?? null) && record.remoteGenerationId === (remote?.generationId ?? null);
}
function migrationNeedsPreservation(reason) {
  return /Existing on both devices|Concurrent edit|Replaced document generation|Live editor blocked|Remote deleted|Remote missing/i.test(reason);
}
function migrationCardLabel(path) {
  const filename = path.split("/").at(-1) || path;
  return [...filename].length > 28 ? "\u2026" + [...filename].slice(-25).join("") : filename;
}

// src/migration-ui-copy.ts
var strings2 = {
  ja: {
    eyebrow: "IGNIS / \u30D0\u30FC\u30B8\u30E7\u30F3\u306E\u4FDD\u8B77\u3068\u79FB\u884C",
    title: "\u3059\u3079\u3066\u6B8B\u3057\u3066\u3001\u3042\u3068\u304B\u3089\u9078\u3076",
    intro: "\u540C\u3058\u540D\u524D\u3067\u3082\u3001\u5225\u3005\u306B\u4F5C\u3063\u305F\u6587\u66F8\u306F\u5225\u7269\u3067\u3059\u3002\u5148\u306B\u3059\u3079\u3066\u306E\u7248\u3092\u5225\u540D\u3067\u4FDD\u5B58\u3057\u3001\u5185\u5BB9\u3092\u6BD4\u3079\u3066\u304B\u3089\u79FB\u884C\u3067\u304D\u307E\u3059\u3002\u5143\u306E\u30D5\u30A1\u30A4\u30EB\u306F\u81EA\u52D5\u3067\u4E0A\u66F8\u304D\u3057\u307E\u305B\u3093\u3002",
    stages: ["01 \xB7 \u5168\u7248\u3092\u4FDD\u5B58", "02 \xB7 \u6BD4\u8F03", "03 \xB7 \u6C7A\u5B9A"],
    count: (issues, saved) => `${issues}\u4EF6\u306E\u78BA\u8A8D\u5F85\u3061 \xB7 ${saved}\u4EF6\u3092\u4FDD\u8B77\u6E08\u307F`,
    saveAll: "\u3059\u3079\u3066\u306E\u7248\u3092\u4FDD\u5B58",
    saving: "\u4FDD\u5B58\u4E2D\u2026",
    initialStatus: "\u5143\u306E\u6587\u66F8\u306F\u5909\u66F4\u3057\u307E\u305B\u3093\u3002",
    saveProgress: "\u5225\u540D\u3067\u4FDD\u5B58\u3057\u3001\u30B5\u30FC\u30D0\u30FC\u306E\u78BA\u8A8D\u3092\u5F85\u3063\u3066\u3044\u307E\u3059\u2026",
    verified: "\u4FDD\u5B58\u3092\u78BA\u8A8D\u3057\u307E\u3057\u305F\u3002\u5143\u306E\u6587\u66F8\u306F\u305D\u306E\u307E\u307E\u3067\u3059\u3002",
    missingCopies: (count2) => `${count2}\u4EF6\u306F\u307E\u3060\u4FDD\u5B58\u3067\u304D\u3066\u3044\u307E\u305B\u3093\u3002\u4FDD\u5B58\u6E08\u307F\u306E\u7248\u306F\u4FDD\u6301\u3057\u3066\u3044\u307E\u3059\u3002`,
    noIssues: "\u78BA\u8A8D\u304C\u5FC5\u8981\u306A\u6587\u66F8\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    listLabel: "\u78BA\u8A8D\u304C\u5FC5\u8981\u306A\u6587\u66F8",
    savedEarlier: "\u5225\u540D\u306E\u4FDD\u8B77\u30B3\u30D4\u30FC\u304C\u3042\u308A\u307E\u3059",
    preservedPair: "\u4E21\u65B9\u306E\u7248\u3092\u30B5\u30FC\u30D0\u30FC\u306B\u4FDD\u5B58\u6E08\u307F",
    preservedLocal: "\u7AEF\u672B\u5074\u306E\u7248\u3092\u30B5\u30FC\u30D0\u30FC\u306B\u4FDD\u5B58\u6E08\u307F",
    savingItem: "\u4FDD\u5B58\u30FB\u691C\u8A3C\u4E2D\u2026",
    needsAttention: "\u672A\u5B8C\u4E86\uFF1A",
    savedHeading: "\u5225\u3005\u306E\u540D\u524D\u3067\u4FDD\u5B58\u3057\u307E\u3057\u305F",
    openCopy: "\u958B\u304F",
    saveSelected: "\u3053\u306E2\u3064\u306E\u7248\u3092\u4FDD\u5B58",
    verifying: "\u4E21\u65B9\u306E\u4FDD\u5B58\u7D50\u679C\u3092\u691C\u8A3C\u3057\u3066\u3044\u307E\u3059\u2026",
    original: "\u5143\u306E\u6587\u66F8\u3092\u958B\u304F",
    comparisonLabel: "\u6587\u66F8\u306E\u30D0\u30FC\u30B8\u30E7\u30F3\u6BD4\u8F03",
    localLabel: "\u3053\u306E\u7AEF\u672B\u306E\u539F\u7A3F",
    remoteLabel: "\u30B5\u30FC\u30D0\u30FC\u306E\u539F\u7A3F",
    loading: "\u5185\u5BB9\u3092\u8AAD\u307F\u8FBC\u3093\u3067\u3044\u307E\u3059\u2026",
    localUnavailable: "\u539F\u7A3F\u306E\u30D7\u30EC\u30D3\u30E5\u30FC\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    serverUnavailable: "\u30B5\u30FC\u30D0\u30FC\u5074\u306E\u539F\u7A3F\u304C\u3042\u308A\u307E\u305B\u3093\uFF08\u307E\u305F\u306F\u30D0\u30A4\u30CA\u30EA\u30D5\u30A1\u30A4\u30EB\u3067\u3059\uFF09\u3002",
    previewTruncated: "\u2026\u30D7\u30EC\u30D3\u30E5\u30FC\u306F\u3053\u3053\u307E\u3067\u3002\u5168\u6587\u306F\u4FDD\u5B58\u6E08\u307F\u30D5\u30A1\u30A4\u30EB\u3067\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002",
    previewFailure: "\u30D7\u30EC\u30D3\u30E5\u30FC\u306B\u5931\u6557\u3057\u307E\u3057\u305F\u304C\u3001\u5143\u306E\u539F\u7A3F\u306F\u4FDD\u6301\u3055\u308C\u3066\u3044\u307E\u3059\u3002",
    finishNote: "\u4E21\u65B9\u306E\u7248\u3092\u78BA\u8A8D\u3057\u305F\u3089\u3001\u5143\u306E\u540D\u524D\u3092\u30B5\u30FC\u30D0\u30FC\u7248\u3078\u5207\u308A\u66FF\u3048\u3089\u308C\u307E\u3059\u3002\u7AEF\u672B\u5074\u306E\u539F\u7A3F\u306F\u5225\u540D\u3067\u6B8B\u308A\u307E\u3059\u3002\u5207\u308A\u66FF\u3048\u308B\u524D\u306B\u5143\u306E\u30CE\u30FC\u30C8\u3092\u9589\u3058\u3066\u304F\u3060\u3055\u3044\u3002",
    finish: "\u4E21\u65B9\u6B8B\u3057\u3066\u79FB\u884C\u3059\u308B",
    confirm: "\u78BA\u8A8D\uFF1A\u5143\u306E\u540D\u524D\u3092\u30B5\u30FC\u30D0\u30FC\u7248\u3078\u5207\u308A\u66FF\u3048\u308B",
    back: "\u623B\u308B",
    finishProgress: "\u4FDD\u5B58\u5185\u5BB9\u3068\u6587\u66F8\u4E16\u4EE3\u3092\u518D\u78BA\u8A8D\u3057\u3066\u3044\u307E\u3059\u2026",
    finished: "\u79FB\u884C\u5B8C\u4E86\u3002\u4E21\u65B9\u306E\u4FDD\u8B77\u30B3\u30D4\u30FC\u306F\u6B8B\u3057\u3066\u3044\u307E\u3059\u3002",
    finishNoteBoth: "\u4E21\u65B9\u306E\u7248\u3092\u5225\u540D\u3067\u4FDD\u5B58\u6E08\u307F\u3067\u3059\u3002\u3069\u3061\u3089\u3092\u5143\u306E\u30D5\u30A1\u30A4\u30EB\u540D\u306E\u6B63\u672C\u306B\u3059\u308B\u304B\u9078\u3079\u307E\u3059\u3002\u9078\u3070\u306A\u304B\u3063\u305F\u7248\u3082\u5225\u540D\u30B3\u30D4\u30FC\u3068\u3057\u3066\u6B8B\u308A\u307E\u3059\u3002\u5207\u308A\u66FF\u3048\u308B\u524D\u306B\u5143\u306E\u30CE\u30FC\u30C8\u3092\u9589\u3058\u3066\u304F\u3060\u3055\u3044\u3002",
    chooseCanonicalHeading: "\u6B63\u672C\u3068\u3057\u3066\u6B8B\u3059\u7248\u3092\u9078\u629E",
    finishLocal: "\u3053\u306E\u7AEF\u672B\u7248\u3092\u6B63\u672C\u306B\u3059\u308B",
    confirmLocal: "\u78BA\u8A8D\uFF1A\u3053\u306E\u7AEF\u672B\u7248\u3092\u6B63\u672C\u3068\u3057\u3066\u30B5\u30FC\u30D0\u30FC\u3078\u53CD\u6620\u3059\u308B",
    finishLocalProgress: "\u4FDD\u5B58\u5185\u5BB9\u3068\u4E16\u4EE3\u3092\u78BA\u8A8D\u3057\u3001\u7AEF\u672B\u7248\u3092\u6B63\u672C\u3068\u3057\u3066\u53CD\u6620\u3057\u3066\u3044\u307E\u3059\u2026",
    finishedLocal: "\u3053\u306E\u7AEF\u672B\u7248\u3092\u6B63\u672C\u3068\u3057\u3066\u53CD\u6620\u3057\u307E\u3057\u305F\u3002\u30B5\u30FC\u30D0\u30FC\u7248\u306E\u4FDD\u8B77\u30B3\u30D4\u30FC\u3082\u6B8B\u3057\u3066\u3044\u307E\u3059\u3002",
    finishServer: "\u30B5\u30FC\u30D0\u30FC\u7248\u3092\u6B63\u672C\u306B\u3059\u308B",
    confirmServer: "\u78BA\u8A8D\uFF1A\u5143\u306E\u540D\u524D\u3092\u30B5\u30FC\u30D0\u30FC\u7248\u3078\u5207\u308A\u66FF\u3048\u308B",
    finishKeepBoth: "\u4E21\u65B9\u6B8B\u3057\u3066\u89E3\u6C7A\u6E08\u307F\u306B\u3059\u308B",
    confirmKeepBoth: "\u78BA\u8A8D\uFF1A\u4E21\u65B9\u306E\u4FDD\u8B77\u30B3\u30D4\u30FC\u3092\u6B8B\u3057\u3066\u8981\u5BFE\u5FDC\u304B\u3089\u5916\u3059",
    finishKeepBothProgress: "\u4FDD\u8B77\u30B3\u30D4\u30FC\u3092\u78BA\u8A8D\u3057\u3001\u89E3\u6C7A\u5C65\u6B74\u3078\u79FB\u52D5\u3057\u3066\u3044\u307E\u3059\u2026",
    finishedKeepBoth: "\u89E3\u6C7A\u6E08\u307F\u306B\u3057\u307E\u3057\u305F\u3002\u4E21\u65B9\u306E\u4FDD\u8B77\u30B3\u30D4\u30FC\u306F\u89E3\u6C7A\u5C65\u6B74\u304B\u3089\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002",
    tabPending: (count2) => `\u8981\u5BFE\u5FDC (${count2})`,
    tabHistory: (count2) => `\u89E3\u6C7A\u5C65\u6B74 (${count2})`,
    historyEmpty: "\u307E\u3060\u89E3\u6C7A\u5C65\u6B74\u306F\u3042\u308A\u307E\u305B\u3093\u3002",
    historyActionLabel: (action) => action === "keep-local" ? "\u3053\u306E\u7AEF\u672B\u7248\u3092\u6B63\u672C" : action === "keep-server" ? "\u30B5\u30FC\u30D0\u30FC\u7248\u3092\u6B63\u672C" : action === "keep-both" ? "\u4E21\u65B9\u6B8B\u3057\u3066\u89E3\u6C7A" : "\u3053\u306E\u7AEF\u672B\u306E\u307F\u4FDD\u6301",
    otherNotesSyncing: "\u672A\u89E3\u6C7A\u306E\u4FDD\u8B77\u306F\u5BFE\u8C61\u30D5\u30A1\u30A4\u30EB\u306E\u307F\u3067\u3059\u3002\u4ED6\u306E\u30CE\u30FC\u30C8\u306F\u901A\u5E38\u3069\u304A\u308A\u540C\u671F\u3055\u308C\u307E\u3059\u3002",
    diffUnified: "Unified",
    diffSplit: "Split",
    diffChangesOnly: "\u5DEE\u5206\u306E\u307F",
    diffFullFile: "\u5168\u6587",
    diffRemoteHeader: "\u30B5\u30FC\u30D0\u30FC\u7248 (-)",
    diffLocalHeader: "\u3053\u306E\u7AEF\u672B\u7248 (+)",
    diffIdentical: "\u30C6\u30AD\u30B9\u30C8\u306E\u5185\u5BB9\u306F\u540C\u4E00\u3067\u3059\uFF08\u4E16\u4EE3\u30FB\u30E1\u30BF\u30C7\u30FC\u30BF\u306E\u307F\u7570\u306A\u308A\u307E\u3059\uFF09\u3002",
    diffTruncated: "\u30D5\u30A1\u30A4\u30EB\u304C\u5927\u304D\u3044\u305F\u3081\u5148\u982D1,500\u884C\u306E\u5DEE\u5206\u3092\u8868\u793A\u3057\u3066\u3044\u307E\u3059\u3002\u5168\u6587\u306F\u4FDD\u5B58\u6E08\u307F\u30B3\u30D4\u30FC\u3067\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002",
    diffHiddenLines: (count2) => `\u22EF \u5909\u66F4\u306E\u306A\u3044 ${count2} \u884C\u3092\u7701\u7565 \u22EF`,
    diffHunkCount: (count2) => `${count2} \u30CF\u30F3\u30AF`,
    historyTitle: "\u30B5\u30FC\u30D0\u30FC\u306E\u540C\u671F\u5C65\u6B74\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093",
    recheckHistory: "\u5C65\u6B74\u3092\u518D\u78BA\u8A8D\u3057\u3066\u540C\u671F\u3092\u518D\u958B",
    recheckingHistory: "\u63A5\u7D9A\u5148\u306E\u540C\u671F\u5C65\u6B74\u3092\u7167\u5408\u4E2D\u2026",
    historyRestored: "\u5143\u306E\u540C\u671F\u5C65\u6B74\u3092\u78BA\u8A8D\u3057\u307E\u3057\u305F\u3002\u540C\u671F\u3092\u518D\u958B\u3057\u307E\u3059\u3002"
  },
  en: {
    eyebrow: "IGNIS / VERSION MIGRATION",
    title: "Keep every version. Decide when ready.",
    intro: "The same filename does not prove the same document. Save every version under a distinct name before comparing. Originals are never overwritten automatically.",
    stages: ["01 \xB7 Preserve", "02 \xB7 Compare", "03 \xB7 Decide"],
    count: (issues, saved) => `${issues} items to review \xB7 ${saved} saved version pairs`,
    saveAll: "Save all versions",
    saving: "Saving versions\u2026",
    initialStatus: "Original files are unchanged.",
    saveProgress: "Saving separate copies and verifying server receipts\u2026",
    verified: "Copies verified. Originals remain untouched.",
    missingCopies: (count2) => `${count2} versions still need attention. Completed copies were kept.`,
    noIssues: "No unresolved migrations.",
    listLabel: "Files needing review",
    savedEarlier: "Saved copies available",
    preservedPair: "Both versions saved on server",
    preservedLocal: "Device version saved on server",
    savingItem: "Saving and verifying\u2026",
    needsAttention: "Needs attention: ",
    savedHeading: "Saved as independent files",
    openCopy: "Open",
    saveSelected: "Save separate copies",
    verifying: "Verifying both server copies\u2026",
    original: "Open original",
    comparisonLabel: "Version comparison",
    localLabel: "This device",
    remoteLabel: "Server original",
    loading: "Loading a read-only preview\u2026",
    localUnavailable: "No local text preview available.",
    serverUnavailable: "No server text preview available (missing or binary).",
    previewTruncated: "\u2026Preview truncated; complete versions are preserved.",
    previewFailure: "Preview unavailable. The original draft is still retained.",
    finishNote: "After comparing both copies, use the server version at the original filename. The device version remains saved separately. Close the original note first.",
    finish: "Finish with both versions kept",
    confirm: "Confirm: use server version at original name",
    back: "Go back",
    finishProgress: "Rechecking saved bytes and document generation\u2026",
    finished: "Migration completed. Both copies retained.",
    finishNoteBoth: "Both versions are saved separately. Choose which version becomes canonical at the original filename. The other version remains saved as a separate copy. Close the original note first.",
    chooseCanonicalHeading: "Choose the canonical version",
    finishLocal: "Keep this device version",
    confirmLocal: "Confirm: keep this device version as canonical",
    finishLocalProgress: "Verifying saved copies and publishing this device version\u2026",
    finishedLocal: "This device version is now canonical. The server copy remains preserved.",
    finishServer: "Keep server version",
    confirmServer: "Confirm: use server version at original name",
    finishKeepBoth: "Keep both & mark resolved",
    confirmKeepBoth: "Confirm: keep both copies and clear from review list",
    finishKeepBothProgress: "Recording both copies in resolution history\u2026",
    finishedKeepBoth: "Marked resolved. Both copies remain listed in Resolution History.",
    tabPending: (count2) => `Pending (${count2})`,
    tabHistory: (count2) => `History (${count2})`,
    historyEmpty: "No resolved items yet.",
    historyActionLabel: (action) => action === "keep-local" ? "Kept device" : action === "keep-server" ? "Kept server" : action === "keep-both" ? "Kept both" : "Local-only",
    otherNotesSyncing: "Protection only applies to the listed files. Other notes continue syncing normally.",
    diffUnified: "Unified",
    diffSplit: "Split",
    diffChangesOnly: "Changes",
    diffFullFile: "Full",
    diffRemoteHeader: "Server (-)",
    diffLocalHeader: "This device (+)",
    diffIdentical: "Text contents are identical (only generation or metadata differs).",
    diffTruncated: "Large file: showing diff for the first 1,500 lines. Open the saved copies for the full text.",
    diffHiddenLines: (count2) => `\u22EF ${count2} unchanged line${count2 === 1 ? "" : "s"} hidden \u22EF`,
    diffHunkCount: (count2) => `${count2} hunk${count2 === 1 ? "" : "s"}`,
    historyTitle: "Server sync history is not verified",
    recheckHistory: "Recheck history and resume sync",
    recheckingHistory: "Comparing the original server history\u2026",
    historyRestored: "Original server history verified. Sync is resuming."
  }
};
function migrationUiCopy(language = mobileUiLanguage()) {
  return strings2[language];
}
function migrationReason(reason, language = mobileUiLanguage()) {
  if (language === "en")
    return reason;
  if (/Existing on both devices/i.test(reason))
    return "\u540C\u3058\u540D\u524D\u306E\u5225\u6587\u66F8\u304C\u3042\u308A\u307E\u3059";
  if (/Replaced document generation/i.test(reason))
    return "\u6587\u66F8\u306E\u4E16\u4EE3\u304C\u5909\u308F\u3063\u3066\u3044\u307E\u3059";
  if (/Live editor blocked/i.test(reason))
    return "\u7DE8\u96C6\u4E2D\u306E\u5C65\u6B74\u304C\u7570\u306A\u308B\u305F\u3081\u3001\u539F\u7A3F\u3092\u4FDD\u8B77\u4E2D";
  if (/Concurrent edit/i.test(reason))
    return "\u5909\u66F4\u304C\u7AF6\u5408\u3057\u3066\u3044\u307E\u3059";
  if (/Server journal identity requires review/i.test(reason)) {
    return "\u63A5\u7D9A\u5148\u306E\u540C\u671F\u5C65\u6B74\u304C\u4EE5\u524D\u306E\u5C65\u6B74\u3068\u4E00\u81F4\u3059\u308B\u304B\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093\u3002\u7AEF\u672B\u306E\u539F\u7A3F\u306F\u4FDD\u6301\u4E2D\u3067\u3059";
  }
  if (/Open editor has uncommitted or unverified text/i.test(reason)) {
    return "\u958B\u3044\u3066\u3044\u308B\u30CE\u30FC\u30C8\u306B\u672A\u4FDD\u5B58\u306E\u5185\u5BB9\u304C\u3042\u308A\u307E\u3059\u3002\u4FDD\u5B58\u5F8C\u306B\u518D\u540C\u671F\u3067\u304D\u307E\u3059";
  }
  if (/Attachment exceeds preview size limit|Size limit/i.test(reason)) {
    return "\u30D5\u30A1\u30A4\u30EB\u304C\u73FE\u5728\u306E\u8EE2\u9001\u4E0A\u9650\uFF081\u4EF64MiB\uFF09\u3092\u8D85\u3048\u3066\u3044\u307E\u3059\u3002\u7AEF\u672B\u5074\u306E\u30D5\u30A1\u30A4\u30EB\u306F\u4FDD\u6301\u4E2D\u3067\u3059";
  }
  if (/Unsent (?:create|modify|rename|delete)/i.test(reason)) {
    return "\u30B5\u30FC\u30D0\u30FC\u306E\u4FDD\u5B58\u78BA\u8A8D\u304C\u307E\u3060\u3042\u308A\u307E\u305B\u3093\u3002\u7AEF\u672B\u306B\u5909\u66F4\u3092\u4FDD\u6301\u3057\u3066\u3044\u307E\u3059";
  }
  if (/Remote missing|Remote deleted/i.test(reason))
    return "\u30B5\u30FC\u30D0\u30FC\u5074\u3067\u524A\u9664\u3055\u308C\u305F\u53EF\u80FD\u6027\u304C\u3042\u308A\u307E\u3059";
  return reason;
}

// src/journal-lineage.ts
var LINEAGE_ID = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
function assessJournalTrust(evidence) {
  const {
    pinnedLineage,
    remoteLineage,
    cursor,
    remoteSeq,
    tracked,
    liveGenerations,
    remoteFiles
  } = evidence;
  if (!remoteLineage || !LINEAGE_ID.test(remoteLineage)) {
    return { state: "hold", reason: "unsupported" };
  }
  if (pinnedLineage && pinnedLineage !== remoteLineage) {
    return { state: "hold", reason: "changed" };
  }
  if (!Number.isSafeInteger(remoteSeq) || remoteSeq < 0 || !Number.isSafeInteger(cursor) || cursor < 0 || remoteSeq < cursor) {
    return { state: "hold", reason: "behind" };
  }
  if (pinnedLineage) {
    return { state: "trusted", lineage: remoteLineage, newlyPinned: false };
  }
  const priorHistory = cursor > 0 || tracked.length > 0 || liveGenerations.length > 0;
  if (!priorHistory) {
    return { state: "trusted", lineage: remoteLineage, newlyPinned: true };
  }
  const continuity = tracked.some((local) => remoteFiles.some((remote) => local.fileId === remote.fileId && local.generationId === remote.generationId)) || liveGenerations.some((id2) => remoteFiles.some((remote) => remote.generationId === id2));
  return continuity ? { state: "trusted", lineage: remoteLineage, newlyPinned: true } : { state: "hold", reason: "legacy-unproven" };
}
function journalProofMatches(pinned, observed) {
  return /^[a-f0-9]{64}$/.test(pinned) && typeof observed === "string" && pinned === observed;
}
function journalHoldMessage(reason) {
  switch (reason) {
    case "unsupported":
      return "Server update required \xB7 local notes retained";
    case "changed":
      return "Server history changed \xB7 sync paused \xB7 local notes retained";
    case "behind":
      return "Server history is behind \xB7 sync paused \xB7 local notes retained";
    case "legacy-unproven":
      return "Server history cannot be verified \xB7 local notes retained";
    case "diverged":
      return "Server history diverged \xB7 sync paused \xB7 local notes retained";
  }
}
function journalHoldExplanation(reason) {
  switch (reason) {
    case "unsupported":
      return "This server does not provide a durable Sync history identity. Update Ignis Server, then recheck. Local drafts and queued edits are unchanged.";
    case "changed":
      return "This Vault name now points to a different Sync history. Restore the former server journal, or explicitly connect to a new Vault and review both versions. No automatic upload or deletion was attempted.";
    case "behind":
      return "The server has fewer journal events than this Connector already acknowledged. Restore the complete server journal and recheck. Your local originals and pending operations remain intact.";
    case "legacy-unproven":
      return "The Connector knows older document generations, but cannot prove that this is their original server after the upgrade. Verify the old journal or use an explicitly separate Vault. Nothing was overwritten.";
    case "diverged":
      return "This server has different operations at a previously confirmed history checkpoint. Restore the original journal or explicitly migrate to another Vault. No queued writes or collaborative edits were sent to the divergent history.";
  }
}

// src/main.ts
var DEFAULT = {
  displayName: "",
  calmCursors: false,
  calmCursorWidth: 1,
  serverUrl: "",
  authMode: "device",
  discoveryUrl: "",
  serverDeviceId: "",
  vaultId: "",
  deviceId: "",
  contentScope: "all",
  deviceContentScope: "follow-server",
  serverMediaBypassExtensions: [],
  deviceMediaBypassExtensions: [],
  localOnlyPaths: [],
  cursor: 0,
  journalLineage: "",
  journalProof: "",
  tombstoneProofs: {},
  baselines: {},
  pending: [],
  pendingWrites: [],
  applyRemoteDeletes: false,
  syncIssues: [],
  undoReviews: [],
  migrations: {},
  resolutionHistory: [],
  yjsIds: {},
  scope: "",
  archivedScopes: []
};
var MAX_FILE_BYTES = 4 * 1024 * 1024;
var AttachmentStillWriting = class extends Error {
};
var textEncoder = new TextEncoder();
function safeBypassList(value) {
  try {
    return [...(0, import_media_bypass2.normalizeMediaBypassExtensions)(value)];
  } catch {
    return [];
  }
}
function isSyncablePath(path) {
  const parts = path.split("/");
  return !!path && !path.includes("\\") && !path.includes("\0") && !path.startsWith("/") && !parts.some((part) => {
    const lower = part.toLowerCase();
    return !part || part === "." || part === ".." || [".obsidian", ".git", ".ignis-connector", ".trash"].includes(lower) || lower.startsWith(".ignis-sync-tmp-") || lower.startsWith(".ignis-collab-tmp-");
  });
}
function isMarkdown(path) {
  return path.toLowerCase().endsWith(".md") && isSyncablePath(path);
}
function normalizeLocalOnlyPaths(value) {
  if (!Array.isArray(value))
    return [];
  return [...new Set(value.filter((path) => typeof path === "string" && path.length <= 2048 && isSyncablePath(path)))].sort();
}
function encodeBase64(bytes) {
  let text2 = "";
  for (let offset = 0; offset < bytes.length; offset += 8192) {
    text2 += String.fromCharCode(...bytes.subarray(offset, offset + 8192));
  }
  return btoa(text2);
}
function validServerUrl(input) {
  return normalizeOrigin(input);
}
async function sha256(content) {
  const copy2 = new Uint8Array(content.byteLength);
  copy2.set(content);
  const digest = await crypto.subtle.digest("SHA-256", copy2.buffer);
  return Array.from(new Uint8Array(digest), (x) => x.toString(16).padStart(2, "0")).join("");
}
async function discover(discoveryUrl, serverDeviceId) {
  const base = new URL(discoveryUrl);
  if (base.protocol !== "https:")
    throw new Error("Discovery must use HTTPS");
  base.searchParams.set("device", serverDeviceId);
  const response = await (0, import_obsidian.requestUrl)({ url: base.toString(), method: "GET" });
  if (response.status !== 200 || !Array.isArray(response.json?.addresses)) {
    throw new Error("Discovery did not return addresses");
  }
  return response.json.addresses.filter((raw) => {
    if (typeof raw !== "string")
      return false;
    try {
      validServerUrl(raw);
      return true;
    } catch {
      return false;
    }
  });
}
var NativeMobileActionsModal = class extends import_obsidian.Modal {
  constructor(app, currentStatus, addFiles, showPeople) {
    super(app);
    this.currentStatus = currentStatus;
    this.addFiles = addFiles;
    this.showPeople = showPeople;
  }
  stateText = null;
  onOpen() {
    const t = mobileUiCopy();
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: "Ignis" });
    this.stateText = contentEl.createEl("p");
    this.refreshStatus();
    new import_obsidian.Setting(contentEl).setName(t.upload).addButton((button) => button.setButtonText(t.chooseFile).onClick(() => {
      this.close();
      this.addFiles();
    }));
    new import_obsidian.Setting(contentEl).setName(t.people).addButton((button) => button.setButtonText(t.openPeople).onClick(() => {
      this.close();
      this.showPeople();
    }));
  }
  refreshStatus() {
    if (this.stateText)
      this.stateText.textContent = mobileUiCopy().status + ": " + this.currentStatus();
  }
  onClose() {
    this.stateText = null;
  }
};
var IgnisConnector = class extends import_obsidian.Plugin {
  fileScope = (0, import_content_scope2.createContentScope)();
  devicePolicy(deviceScope = this.settings.deviceContentScope || "follow-server", deviceBypass = this.settings.deviceMediaBypassExtensions || [], serverScope = this.settings.contentScope || "all", serverBypass = this.settings.serverMediaBypassExtensions || []) {
    return (0, import_content_scope2.createContentScope)(
      effectiveContentScope(serverScope, deviceScope),
      effectiveMediaBypassExtensions(
        serverScope,
        deviceScope,
        serverBypass,
        deviceBypass
      )
    );
  }
  canShare(path) {
    return this.fileScope.allowsPath(path) && !this.isLocalOnly(path);
  }
  isLocalOnly(path) {
    return (this.settings?.localOnlyPaths || []).includes(path);
  }
  getLocalOnlyPaths() {
    return [...this.settings.localOnlyPaths || []];
  }
  async setLocalOnlyPath(path, ignored) {
    if (typeof path !== "string" || path.length > 2048 || !isSyncablePath(path)) {
      return { ok: false, message: "Use a valid relative Vault file path." };
    }
    const previous = this.getLocalOnlyPaths();
    if (previous.includes(path) === ignored) {
      return { ok: true, message: ignored ? "Already kept only on this device." : "Path is already eligible for the normal sharing rules." };
    }
    if (this.syncing)
      return {
        ok: false,
        message: "A sync is in progress. Retry when it finishes."
      };
    if (ignored) {
      if ([...this.settings.pending || [], ...this.settings.pendingWrites || []].some((op) => op.path === path || "toPath" in op && op.toPath === path)) {
        return { ok: false, message: "Unsent work for this path must be reviewed before excluding it. Nothing was dropped." };
      }
      if (this.live?.isManaged(path) || this.live?.hasUnsettled?.(path))
        return {
          ok: false,
          message: "Close this note's live editor and finish pending collaboration before excluding it. Unsent edits are preserved."
        };
    }
    const priorIssues = [...this.settings.syncIssues || []];
    this.settings.localOnlyPaths = normalizeLocalOnlyPaths(
      ignored ? [...previous, path] : previous.filter((item) => item !== path)
    );
    if (ignored) {
      this.settings.syncIssues = priorIssues.filter((issue) => issue.path !== path);
      this.recordResolution({
        path,
        action: "local-only",
        resolvedAt: (/* @__PURE__ */ new Date()).toISOString()
      });
    }
    try {
      await this.persistSettings();
    } catch {
      this.settings.localOnlyPaths = [...previous];
      this.settings.syncIssues = priorIssues;
      return { ok: false, message: "Could not save the local-only policy; nothing changed." };
    }
    this.showStatus((this.settings.syncIssues || []).length ? this.settings.syncIssues.length + (this.settings.syncIssues.length === 1 ? " item needs review" : " items need review") : "Syncing \xB7 checking device-only paths");
    this.schedule();
    return { ok: true, message: ignored ? "Kept on this device. This path will not be uploaded, downloaded or joined for live editing. Existing remote copies are not deleted." : "Path returned to normal sync rules; any independent versions will be reviewed." };
  }
  rebuildFileScope() {
    this.fileScope = this.devicePolicy();
  }
  getSharingDetails() {
    const files = typeof this.app?.vault?.getFiles === "function" ? this.app.vault.getFiles() : [];
    return {
      ...sharingSummary(
        files,
        this.settings.contentScope || "all",
        this.settings.deviceContentScope || "follow-server",
        this.settings.pending || [],
        this.settings.pendingWrites || [],
        this.settings.serverMediaBypassExtensions || [],
        this.settings.deviceMediaBypassExtensions || [],
        this.settings.localOnlyPaths || []
      ),
      emptyFolders: this.emptyLocalFolders().length,
      explicitLocalOnlyRules: (this.settings.localOnlyPaths || []).length
    };
  }
  emptyLocalFolders() {
    const entries = typeof this.app?.vault?.getAllLoadedFiles === "function" ? this.app.vault.getAllLoadedFiles() : [];
    return entries.filter(
      (entry) => entry && typeof entry.path === "string" && isSyncablePath(entry.path) && Array.isArray(entry.children) && entry.children.length === 0
    ).map((entry) => entry.path);
  }
  getServerMediaBypassExtensions() {
    return (0, import_media_bypass2.normalizeMediaBypassExtensions)(
      this.settings.serverMediaBypassExtensions || []
    );
  }
  getDeviceMediaBypassExtensions() {
    return (0, import_media_bypass2.normalizeMediaBypassExtensions)(
      this.settings.deviceMediaBypassExtensions || []
    );
  }
  async setDeviceMediaBypassExtensions(value) {
    let proposed;
    try {
      proposed = (0, import_media_bypass2.normalizeMediaBypassExtensions)(value);
    } catch {
      return { ok: false, message: "Unsupported file extension selection." };
    }
    if (!this.ready())
      return { ok: false, message: "Verify the Ignis connection before changing media bypass." };
    if (this.syncing)
      return { ok: false, message: "A sync is running. Retry when it finishes." };
    const scope = this.settings.deviceContentScope || "follow-server";
    if (scope !== "markdown-only")
      return { ok: false, message: "Enable Keep attachments on this device to choose individual exceptions." };
    const selected = effectiveMediaBypassExtensions(
      this.settings.contentScope || "all",
      scope,
      this.settings.serverMediaBypassExtensions || [],
      proposed
    );
    if (selected.length !== proposed.length)
      return { ok: false, message: "The server has not authorized those file types. Ask the Mac owner to approve them." };
    const target = this.devicePolicy(scope, proposed);
    if ([...this.settings.pending || [], ...this.settings.pendingWrites || []].some((item) => !target.allowsPath(item.path) || "toPath" in item && typeof item.toPath === "string" && !target.allowsPath(item.toPath))) {
      return { ok: false, message: "Unsent operations for excluded files need review first." };
    }
    const previous = [...this.settings.deviceMediaBypassExtensions || []];
    this.settings.deviceMediaBypassExtensions = [...proposed];
    this.rebuildFileScope();
    try {
      await this.persistSettings();
    } catch {
      this.settings.deviceMediaBypassExtensions = previous;
      this.rebuildFileScope();
      return { ok: false, message: "Could not save bypass; previous choice restored." };
    }
    this.schedule();
    return { ok: true, message: proposed.length ? "Selected types now use IGNIS Sync independently of Syncthing (4 MiB maximum)." : "Document/media exceptions disabled on this device." };
  }
  async setDeviceContentScope(value) {
    if (value !== "markdown-only" && value !== "follow-server") {
      return { ok: false, message: "Unsupported device sharing preference." };
    }
    if (this.settings.deviceContentScope === value) {
      return { ok: true, message: "Device sharing preference is unchanged." };
    }
    if (this.syncing) {
      return { ok: false, message: "A sync is in progress. Retry this change after it finishes." };
    }
    const target = this.devicePolicy(value);
    const previousEffective = effectiveContentScope(
      this.settings.contentScope || "all",
      this.settings.deviceContentScope || "follow-server"
    );
    const queued = [
      ...this.settings.pending || [],
      ...this.settings.pendingWrites || []
    ];
    const blocked = queued.filter(
      (op) => !target.allowsPath(op.path) || op.toPath && !target.allowsPath(op.toPath)
    );
    if (blocked.length && (previousEffective !== target.mode || blocked.some((op) => this.fileScope.allowsPath(op.path) || op.toPath && this.fileScope.allowsPath(op.toPath)))) {
      return { ok: false, message: blocked.length + " unsent attachment operation(s) require review. The previous setting was preserved." };
    }
    const previous = this.settings.deviceContentScope || "follow-server";
    this.settings.deviceContentScope = value;
    this.rebuildFileScope();
    try {
      await this.persistSettings();
    } catch {
      this.settings.deviceContentScope = previous;
      this.rebuildFileScope();
      return { ok: false, message: "Could not save the device preference. The previous setting was restored." };
    }
    this.schedule();
    return { ok: true, message: value === "markdown-only" ? "Attachments stay on this device. Markdown remains shared." : "Using the server's allowed file types on this device." };
  }
  async recheckSharingScope() {
    if (!this.ready()) {
      return { ok: false, message: "Verify your Ignis connection before checking server sharing rules." };
    }
    if (this.syncing) {
      return { ok: false, message: "Finish the current sync before rechecking the server's sharing rules." };
    }
    const scope = this.settings.scope;
    const deviceId = this.settings.deviceId;
    const vaultId = this.settings.vaultId;
    const attempt = this.connectionAttempt;
    try {
      const reply = await this.deviceRequest(
        "/vaults/" + encodeURIComponent(vaultId) + "/session"
      );
      const session = reply.json;
      if (scope !== this.settings.scope || deviceId !== this.settings.deviceId || vaultId !== this.settings.vaultId || attempt !== this.connectionAttempt || session?.vaultId !== vaultId || session?.deviceId !== deviceId || !["all", "markdown-only"].includes(session.contentScope)) {
        return { ok: false, message: "Server identity or sharing rules could not be verified; settings unchanged." };
      }
      let serverBypass;
      try {
        serverBypass = [...(0, import_media_bypass2.normalizeMediaBypassExtensions)(
          session.mediaBypassExtensions || []
        )];
      } catch {
        return { ok: false, message: "Server returned invalid file sharing exceptions; settings unchanged." };
      }
      const target = this.devicePolicy(
        this.settings.deviceContentScope || "follow-server",
        this.settings.deviceMediaBypassExtensions || [],
        session.contentScope,
        serverBypass
      );
      const pending = [
        ...this.settings.pending || [],
        ...this.settings.pendingWrites || []
      ];
      if (pending.some((item) => !target.allowsPath(item.path) || item.toPath && !target.allowsPath(item.toPath))) {
        return { ok: false, message: "Unsent attachment operations conflict with the server's rules. Resolve those operations before changing the sharing scope." };
      }
      if (session.contentScope !== this.settings.contentScope || JSON.stringify(serverBypass) !== JSON.stringify(this.settings.serverMediaBypassExtensions || [])) {
        const previousScope = this.settings.contentScope;
        const previousBypass = this.settings.serverMediaBypassExtensions || [];
        this.settings.contentScope = session.contentScope;
        this.settings.serverMediaBypassExtensions = serverBypass;
        this.rebuildFileScope();
        try {
          await this.persistSettings();
        } catch {
          this.settings.contentScope = previousScope;
          this.settings.serverMediaBypassExtensions = previousBypass;
          this.rebuildFileScope();
          return { ok: false, message: "Could not save verified sharing rules; previous state retained." };
        }
        this.schedule();
      }
      return { ok: true, message: (session.contentScope === "markdown-only" ? "Server: Markdown only." : "Server: Markdown + small attachments.") + (this.settings.deviceContentScope === "markdown-only" ? " This device keeps attachments locally except selected bypass types." : "") + (serverBypass.length ? " Allowed bypass: " + serverBypass.join(", ") + "." : "") };
    } catch {
      return { ok: false, message: "Could not check current sharing rules. Local files remain unchanged." };
    }
  }
  incomingLink = "";
  token = "";
  // Whether a verified *session* also has a verified restart-safe token.
  credentialDurability = "verified";
  socket = null;
  syncing = false;
  syncDrain = null;
  releaseSyncDrain = null;
  migrationBusy = false;
  queued = false;
  quiet = /* @__PURE__ */ new Set();
  status = null;
  collaborationRibbon = null;
  mobileActions = null;
  mobileConnection = null;
  mobileConnectionDot = null;
  mobileMenu = null;
  migrationModal = null;
  undoReviewModal = null;
  unmountMobileNavbar = null;
  statusText = "Not connected";
  statusObservers = /* @__PURE__ */ new Set();
  timer = null;
  lastError = "";
  live;
  reconnectTimer = null;
  stopped = false;
  needsReload = false;
  authBlocked = false;
  retryCount = 0;
  persistTail = Promise.resolve();
  connectionAttempt = 0;
  // Highest durable server sequence evidenced by this client's operation
  // receipts. A manifest below this frontier cannot certify a full sync.
  latestOperationReceipt = null;
  // Explanations are a projection of durable pending opIds, not another
  // authority. Recomputed on replay after restart; never used to drop data.
  outboundFailures = /* @__PURE__ */ new Map();
  historyHold = null;
  observeOperationReceipt(seq) {
    const scope = this.settings.scope;
    const previous = this.latestOperationReceipt;
    this.latestOperationReceipt = {
      scope,
      seq: previous?.scope === scope ? Math.max(previous.seq, seq) : seq
    };
  }
  persistSettings() {
    const snapshot = JSON.parse(JSON.stringify(this.settings));
    const next = this.persistTail.catch(() => {
    }).then(() => this.saveData(snapshot));
    this.persistTail = next;
    return next;
  }
  async onload() {
    const saved = await this.loadData();
    this.settings = {
      ...DEFAULT,
      ...saved,
      contentScope: saved?.contentScope === "markdown-only" ? "markdown-only" : "all",
      deviceContentScope: saved?.deviceContentScope === "markdown-only" ? "markdown-only" : "follow-server",
      serverMediaBypassExtensions: safeBypassList(saved?.serverMediaBypassExtensions),
      deviceMediaBypassExtensions: safeBypassList(saved?.deviceMediaBypassExtensions),
      localOnlyPaths: normalizeLocalOnlyPaths(saved?.localOnlyPaths),
      displayName: normalizeDisplayName(
        typeof saved?.displayName === "string" ? saved.displayName : ""
      ),
      calmCursors: saved?.calmCursors === true,
      calmCursorWidth: safeCalmCursorWidth(saved?.calmCursorWidth),
      baselines: saved?.baselines || {},
      journalLineage: typeof saved?.journalLineage === "string" ? saved.journalLineage : "",
      journalProof: typeof saved?.journalProof === "string" ? saved.journalProof : "",
      tombstoneProofs: saved?.tombstoneProofs || {},
      pending: saved?.pending || [],
      pendingWrites: saved?.pendingWrites || [],
      applyRemoteDeletes: saved?.applyRemoteDeletes === true,
      syncIssues: saved?.syncIssues || [],
      undoReviews: Array.isArray(saved?.undoReviews) ? saved.undoReviews.filter((entry) => typeof entry?.scope === "string" && typeof entry?.path === "string" && typeof entry?.deleted === "string" && entry.deleted.length <= MAX_FILE_BYTES && (entry?.operation === "undo" || entry?.operation === "redo") && (entry?.reason === "boundary-removed" || entry?.reason === "target-changed") && typeof entry?.context === "string" && (entry?.documentId === null || typeof entry?.documentId === "string") && typeof entry?.capturedAt === "number") : [],
      migrations: saved?.migrations || {},
      resolutionHistory: Array.isArray(saved?.resolutionHistory) ? saved.resolutionHistory.filter((entry) => typeof entry?.path === "string" && (entry?.action === "keep-local" || entry?.action === "keep-server" || entry?.action === "keep-both" || entry?.action === "local-only") && typeof entry?.resolvedAt === "string") : [],
      yjsIds: saved?.yjsIds || {},
      archivedScopes: saved?.archivedScopes || []
    };
    this.rebuildFileScope();
    if (!this.settings.scope && this.settings.serverUrl && this.settings.vaultId) {
      try {
        this.settings.scope = this.currentScope();
      } catch {
      }
    }
    this.live = new NativeYjs({
      vaultId: () => this.settings.vaultId,
      origin: () => this.settings.serverUrl,
      pathForView: (view) => {
        const path = view.state.field(import_obsidian.editorInfoField, false)?.file?.path || null;
        return path && this.canShare(path) ? path : null;
      },
      allowedPath: (path) => this.canShare(path),
      knownId: (path) => this.settings.yjsIds[path] || null,
      fileBaseline: (path) => this.settings.baselines[path] || null,
      rememberId: async (path, id2) => {
        this.settings.yjsIds[path] = id2;
        await this.persistSettings();
      },
      displayName: () => this.getDisplayName(),
      mobile: import_obsidian.Platform.isMobile,
      cursorAppearance: () => ({
        calm: this.settings.calmCursors,
        width: this.settings.calmCursorWidth
      }),
      send: (message) => {
        if (message.path && !this.canShare(message.path))
          return;
        if (!this.historyHold && this.socket?.readyState === WebSocket.OPEN) {
          this.socket.send(JSON.stringify(message));
        }
      },
      notify: (path, status) => {
        this.lastError = path + ": " + status;
        if (/\b(?:Undo|Redo) needs review\b/.test(status)) {
          this.rememberUndoReviews();
          new import_obsidian.Notice(mobileUiLanguage() === "ja" ? "\u5143\u306B\u623B\u3059\u4F4D\u7F6E\u3092\u78BA\u5B9A\u3067\u304D\u307E\u305B\u3093\u3002Ignis\u306E\u5171\u540C\u7DE8\u96C6\u8005\u304B\u3089\u64CD\u4F5C\u3092\u78BA\u8A8D\u3067\u304D\u307E\u3059\u3002" : "Cannot safely place the edit. Open Ignis collaborators to review.", 7e3);
          this.showStatus(this.statusText);
        } else {
          this.showStatus(status);
        }
      },
      compositionChanged: (path) => {
        if (this.app.workspace.getActiveFile()?.path === path) {
          this.renderStatus();
        }
      }
    });
    this.registerEditorExtension(this.live.extension());
    if (!import_obsidian.Platform.isMobile) {
      this.status = this.addStatusBarItem();
      this.status.setAttribute("role", "button");
      this.status.setAttribute("tabindex", "0");
      this.status.setAttribute("aria-haspopup", "dialog");
      this.status.style.cursor = "pointer";
      this.registerDomEvent(this.status, "click", () => this.openSyncIssues());
      this.registerDomEvent(this.status, "keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          this.openSyncIssues();
        }
      });
    }
    this.showStatus("Not connected");
    this.addSettingTab(new ConnectorSettings(this.app, this));
    this.collaborationRibbon = this.addRibbonIcon(
      "users",
      "Ignis collaborators and display name",
      () => this.openCollaborators()
    );
    this.addRibbonIcon("upload", "Import files to this Obsidian Vault", () => this.openFilePicker());
    if (import_obsidian.Platform.isMobile)
      this.createMobileActions();
    this.showStatus(this.statusText);
    this.registerEvent(this.app.workspace.on(
      "active-leaf-change",
      () => this.renderStatus()
    ));
    this.addCommand({
      id: "show-collaborators",
      name: "Show collaborators and display name",
      callback: () => this.openCollaborators()
    });
    this.addCommand({
      id: "review-undo",
      name: "Review pending Undo / Redo edits",
      callback: () => this.openUndoReview()
    });
    this.addCommand({
      id: "change-display-name",
      name: "Change my Ignis display name",
      callback: () => this.openDisplayName()
    });
    this.addCommand({
      id: "import-files-to-vault",
      name: "Import files into this Obsidian Vault",
      callback: () => this.openFilePicker()
    });
    this.registerObsidianProtocolHandler("ignis-connector", (params2) => {
      if (typeof params2.link !== "string")
        return;
      try {
        parseJoinLink(params2.link);
        this.incomingLink = params2.link;
        this.app.setting?.open();
        this.app.setting?.openTabById?.(this.manifest.id);
      } catch {
        new import_obsidian.Notice("Invalid Ignis connection link");
      }
    });
    this.addCommand({
      id: "sync-now",
      name: "Sync with Ignis now",
      callback: () => void this.syncNow()
    });
    this.addCommand({
      id: "discover-server",
      name: "Check Syncthing Discovery addresses",
      callback: () => void this.inspectDiscovery()
    });
    this.addCommand({
      id: "show-sync-issues",
      name: "Review Ignis sync issues",
      callback: () => this.openSyncIssues()
    });
    this.registerEvent(this.app.vault.on("modify", (file) => {
      if (file instanceof import_obsidian.TFile && this.canShare(file.path) && !this.quiet.has(file.path)) {
        this.schedule();
      }
    }));
    this.registerEvent(this.app.vault.on("create", (file) => {
      if (file instanceof import_obsidian.TFile && this.canShare(file.path) && !this.quiet.has(file.path)) {
        this.schedule();
      }
    }));
    this.registerEvent(this.app.vault.on("rename", (file, oldPath) => {
      if (!(file instanceof import_obsidian.TFile) || this.quiet.has(file.path) || !this.canShare(oldPath) || !this.canShare(file.path))
        return;
      if (!this.live.relocate(oldPath, file.path))
        return;
      const yjsId = this.settings.yjsIds[oldPath];
      if (yjsId) {
        this.settings.yjsIds[file.path] = yjsId;
        delete this.settings.yjsIds[oldPath];
      }
      const tracked = localPaths(this.settings).has(oldPath);
      const queued = queueRename(this.settings, oldPath, file.path, crypto.randomUUID());
      if (tracked && !queued) {
        this.lastError = "Cannot queue conflicting local rename: " + oldPath;
        this.showStatus("Rename needs review");
      }
      void this.persistSettings().then(() => this.schedule());
    }));
    this.registerEvent(this.app.vault.on("delete", (file) => {
      if (!(file instanceof import_obsidian.TFile) || this.quiet.has(file.path) || !this.canShare(file.path))
        return;
      queueDelete(this.settings, file.path, crypto.randomUUID());
      void this.persistSettings().then(() => this.schedule());
    }));
    this.registerInterval(window.setInterval(() => this.schedule(), 45e3));
    this.registerEvent(this.app.workspace.on("active-leaf-change", () => this.schedule()));
    this.registerDomEvent(document, "visibilitychange", () => {
      if (document.visibilityState === "visible")
        this.recoverConnection();
    });
    this.registerDomEvent(window, "pageshow", () => this.recoverConnection());
    this.registerDomEvent(window, "online", () => this.recoverConnection());
    this.token = await this.getSavedSecret();
    this.credentialDurability = this.token ? "verified" : "session-only";
    if (this.ready()) {
      this.connectSocket();
      this.schedule();
    } else if (this.settings.vaultId && this.settings.serverUrl && this.settings.authMode === "device") {
      this.showStatus("Reconnect \xB7 device token required \xB7 local notes retained");
    }
  }
  takeIncomingLink() {
    const link = this.incomingLink;
    this.incomingLink = "";
    return link;
  }
  getDisplayName() {
    return effectiveDisplayName(
      this.settings.displayName || "",
      this.settings.deviceId
    );
  }
  async setDisplayName(value) {
    const next = normalizeDisplayName(value);
    if (this.settings.displayName === next)
      return;
    this.settings.displayName = next;
    await this.persistSettings();
    this.live.updateDisplayName();
  }
  async setCalmCursorAppearance(calm, width) {
    const next = { calm: calm === true, width: safeCalmCursorWidth(width) };
    if (this.settings.calmCursors === next.calm && this.settings.calmCursorWidth === next.width) {
      return { ok: true, message: "Cursor appearance unchanged." };
    }
    const previous = {
      calm: this.settings.calmCursors,
      width: this.settings.calmCursorWidth
    };
    this.settings.calmCursors = next.calm;
    this.settings.calmCursorWidth = next.width;
    try {
      await this.persistSettings();
    } catch {
      this.settings.calmCursors = previous.calm;
      this.settings.calmCursorWidth = previous.width;
      return {
        ok: false,
        message: "Could not save the cursor preference; previous appearance retained."
      };
    }
    this.live?.refreshCursorAppearance();
    return { ok: true, message: next.calm ? "Calm cursor enabled for this device (" + next.width + " px)." : "Standard collaborator cursors restored for this device." };
  }
  openDisplayName() {
    new DisplayNameModal(this.app, this).open();
  }
  openCollaborators() {
    new CollaboratorsModal(this.app, this).open();
  }
  getUndoReviews() {
    const scope = this.settings?.scope;
    const reviews = /* @__PURE__ */ new Map();
    for (const stored of this.settings?.undoReviews || []) {
      if (stored.scope === scope) {
        reviews.set([stored.path, stored.documentId, stored.operation].join("|"), stored);
      }
    }
    for (const review of this.live?.pendingUndoReviews?.() || []) {
      reviews.set([review.path, review.documentId, review.operation].join("|"), review);
    }
    return [...reviews.values()];
  }
  rememberUndoReviews() {
    const scope = this.settings.scope;
    if (!scope)
      return;
    const reviews = this.live?.pendingUndoReviews?.() || [];
    if (!reviews.length)
      return;
    const current = this.settings.undoReviews || [];
    const retained = current.filter((entry) => !reviews.some((review) => review.path === entry.path && review.documentId === entry.documentId && review.operation === entry.operation && entry.scope === scope));
    this.settings.undoReviews = [
      ...retained,
      ...reviews.map((review) => ({ ...review, scope, capturedAt: Date.now() }))
    ];
    void this.persistSettings().catch(() => {
      new import_obsidian.Notice("Ignis could not save the Undo review. Copy its text before closing Obsidian.");
    });
  }
  dismissUndoReview(review) {
    const scope = this.settings?.scope;
    const previous = this.settings?.undoReviews || [];
    const retained = previous.filter((entry) => !(entry.scope === scope && entry.path === review.path && entry.documentId === review.documentId && entry.operation === review.operation));
    const removedSaved = retained.length !== previous.length;
    const removedLive = this.live?.dismissUndoReview?.(review.path, review.documentId) || false;
    if (!removedSaved && !removedLive)
      return false;
    this.settings.undoReviews = retained;
    void this.persistSettings().catch(() => new import_obsidian.Notice("Could not save the acknowledgement. Review may reappear after restart."));
    this.showStatus(this.statusText);
    return true;
  }
  openUndoReview() {
    if (!this.getUndoReviews().length) {
      new import_obsidian.Notice(mobileUiLanguage() === "ja" ? "\u78BA\u8A8D\u304C\u5FC5\u8981\u306AUndo\u30FBRedo\u306F\u3042\u308A\u307E\u305B\u3093\u3002" : "No Undo or Redo edits need review.");
      return;
    }
    if (this.undoReviewModal) {
      this.undoReviewModal.refresh();
      return;
    }
    this.undoReviewModal = new UndoReviewModal(this.app, this);
    this.undoReviewModal.open();
  }
  undoReviewModalClosed(modal) {
    if (this.undoReviewModal === modal)
      this.undoReviewModal = null;
  }
  getCurrentStatus() {
    const currentPath = this.app?.workspace?.getActiveFile?.()?.path || null;
    const composition = this.live?.compositionState?.(currentPath);
    const count2 = this.getUndoReviews().length;
    const status = this.historyHold ? journalHoldMessage(this.historyHold) : composition?.composing ? this.statusText.replace(
      /^(?:Synced · server acknowledged|Server persisted collaborative edits)$/,
      "Server has received provisional text"
    ) + " \xB7 IME not confirmed" + (composition.peerEditWaiting ? " \xB7 peer edit waiting" : "") : this.statusText;
    const credentialWarning = this.ready() && this.settings.authMode === "device" && this.credentialDurability !== "verified" ? " \xB7 device token not saved" : "";
    return status + credentialWarning + (count2 ? mobileUiLanguage() === "ja" ? " \xB7 Undo/Redo " + count2 + "\u4EF6\u3092\u78BA\u8A8D" : " \xB7 " + count2 + " Undo/Redo need review" : "");
  }
  createMobileActions() {
    const action = document.createElement("div");
    action.className = "mobile-navbar-action ignis-connector-navbar-action";
    action.style.position = "relative";
    action.style.minWidth = "36px";
    const connection = document.createElement("button");
    connection.type = "button";
    connection.className = "ignis-connector-navbar-trigger";
    connection.setAttribute("aria-haspopup", "dialog");
    Object.assign(connection.style, {
      position: "relative",
      border: "0",
      padding: "0",
      background: "transparent",
      color: "var(--text-normal)",
      touchAction: "manipulation",
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    });
    (0, import_obsidian.setIcon)(connection, "flame");
    const dot = document.createElement("span");
    Object.assign(dot.style, {
      position: "absolute",
      top: "calc(50% - 20px)",
      left: "calc(50% + 8px)",
      width: "9px",
      height: "9px",
      borderRadius: "50%",
      border: "2px solid var(--background-primary)",
      background: "var(--text-muted)",
      pointerEvents: "none"
    });
    dot.setAttribute("aria-hidden", "true");
    connection.appendChild(dot);
    connection.addEventListener("click", () => {
      this.mobileMenu?.close();
      this.mobileMenu = new NativeMobileActionsModal(
        this.app,
        () => nativeConnectionState(
          this.getCurrentStatus(),
          this.ready(),
          this.socket?.readyState === WebSocket.OPEN,
          mobileUiLanguage()
        ).label,
        () => this.openFilePicker(),
        () => this.openCollaborators()
      );
      this.mobileMenu.open();
    });
    action.appendChild(connection);
    this.unmountMobileNavbar = mountMobileNavbarAction(action);
    this.mobileActions = action;
    this.mobileConnection = connection;
    this.mobileConnectionDot = dot;
  }
  openFilePicker() {
    const input = document.createElement("input");
    input.type = "file";
    input.multiple = true;
    input.className = "ignis-native-upload-input";
    input.setAttribute("aria-label", "Choose files for Obsidian Vault");
    Object.assign(input.style, {
      position: "fixed",
      width: "1px",
      height: "1px",
      opacity: "0",
      left: "-100px",
      top: "0"
    });
    const cleanup = () => input.remove();
    input.addEventListener("cancel", cleanup, { once: true });
    input.addEventListener("change", async () => {
      const files = Array.from(input.files || []);
      if (!files.length) {
        cleanup();
        return;
      }
      try {
        new import_obsidian.Notice("Importing " + files.length + " file(s) into Obsidian\u2026");
        const outcome = await importNativeFiles(
          this.app.vault,
          files,
          isSyncablePath,
          MAX_FILE_BYTES
        );
        if (outcome.imported) {
          this.showStatus(this.ready() ? "Syncing" : "Pending \xB7 locally retained");
          this.schedule();
          new import_obsidian.Notice("Imported " + outcome.imported + " file(s)." + (effectiveContentScope(
            this.settings.contentScope,
            this.settings.deviceContentScope || "follow-server"
          ) === "markdown-only" ? " Markdown files sync; attachments stay on this device." : " Ignis sync queued."));
        }
        if (outcome.failed || outcome.tooLarge) {
          new import_obsidian.Notice("Skipped " + (outcome.failed + outcome.tooLarge) + " file(s); Ignis Sync supports attachments up to 4 MiB.", 6e3);
        }
      } finally {
        cleanup();
      }
    });
    document.body.appendChild(input);
    input.click();
  }
  openSyncIssues() {
    const queued = [
      ...(this.settings.pending || []).map((operation) => ({
        path: operation.path,
        reason: "Unsent " + operation.type + (operation.toPath ? " to " + operation.toPath : "") + (this.outboundFailures.has(operation.opId) ? "; server conflict: " + this.outboundFailures.get(operation.opId) + ". Local operation retained for review." : "; retained until the server acknowledges it.")
      })),
      ...(this.settings.pendingWrites || []).map((operation) => ({
        path: operation.path,
        reason: "Unsent " + operation.type + (this.outboundFailures.has(operation.opId) ? "; server conflict: " + this.outboundFailures.get(operation.opId) + ". Staged bytes retained for review." : "; staged bytes are retained for safe retry.")
      }))
    ];
    const issues = [...this.settings.syncIssues || [], ...queued].filter((issue) => !this.isLocalOnly(issue.path));
    if (this.migrationModal) {
      this.migrationModal.refresh(issues, this.lastError);
      return;
    }
    this.migrationModal = new MigrationModal(this.app, this, issues, this.lastError);
    this.migrationModal.open();
  }
  migrationModalClosed(modal) {
    if (this.migrationModal === modal)
      this.migrationModal = null;
  }
  getMigrationIssues() {
    const issues = [...this.settings.syncIssues || []];
    const seen = new Set(issues.map((issue) => issue.path));
    for (const path of this.live.blockingPaths()) {
      if (!seen.has(path)) {
        issues.push({ path, reason: "Live editor blocked; local draft retained" });
      }
    }
    return issues.filter((issue) => !this.isLocalOnly(issue.path) && migrationNeedsPreservation(issue.reason));
  }
  getPreservedMigration(path) {
    const record = this.settings.migrations?.[path];
    return record?.scope === this.settings.scope ? record : void 0;
  }
  async snapshotMigrationSource(path) {
    const file = this.app.vault.getAbstractFileByPath(path);
    if (!(file instanceof import_obsidian.TFile))
      throw new Error("Local version is no longer available");
    let data;
    if (isMarkdown(path)) {
      const pane = this.app.workspace.getLeavesOfType("markdown").find((leaf) => leaf.view.file?.path === path);
      const editor = pane?.view?.editor;
      data = typeof editor?.getValue === "function" ? editor.getValue() : await this.app.vault.read(file);
    } else {
      data = await this.app.vault.readBinary(file);
    }
    const bytes = typeof data === "string" ? textEncoder.encode(data) : new Uint8Array(data);
    if (bytes.byteLength > MAX_FILE_BYTES) {
      throw new Error("This version exceeds the 4 MiB sync limit; local original is retained");
    }
    return { data, hash: await sha256(bytes) };
  }
  async ensureMigrationCopy(original, role, identity, value, digest, remoteFiles) {
    for (let index = 0; index < 100; index++) {
      const candidate = migrationVersionPath(original, role, identity, digest, index);
      if (!this.canShare(candidate))
        throw new Error("Saved version is outside the sharing policy");
      const local = this.app.vault.getAbstractFileByPath(candidate);
      const remote = remoteFiles.find((file) => file.path === candidate);
      if (local && !(local instanceof import_obsidian.TFile))
        continue;
      if (local && await this.localHash(local) !== digest)
        continue;
      if (remote && remote.hash !== digest)
        continue;
      if (!local) {
        await this.writeLocal(candidate, value);
      }
      const saved = this.app.vault.getAbstractFileByPath(candidate);
      if (!(saved instanceof import_obsidian.TFile) || await this.localHash(saved) !== digest) {
        throw new Error("Could not verify the saved local copy: " + candidate);
      }
      if (remote) {
        this.saveBase(candidate, remote);
        await this.persistSettings();
      } else {
        await this.stageAndSend("create", saved);
      }
      if (this.settings.baselines[candidate]?.hash !== digest) {
        throw new Error("Server has not acknowledged the saved version");
      }
      return candidate;
    }
    throw new Error("Could not allocate an independent version filename");
  }
  async previewMigration(path) {
    if (!this.ready() || !this.canShare(path)) {
      throw new Error("Verify the Vault connection before comparing versions");
    }
    const manifest = await this.api("/vaults/" + encodeURIComponent(this.settings.vaultId) + "/manifest");
    const remote = manifest.files.find((file) => file.path === path) || null;
    const localFile = this.app.vault.getAbstractFileByPath(path);
    const local = localFile instanceof import_obsidian.TFile ? await this.snapshotMigrationSource(path) : null;
    const remoteBytes = remote ? await this.remoteBytes(remote) : null;
    return {
      local: local && typeof local.data === "string" ? local.data : null,
      remote: remoteBytes && isMarkdown(path) ? new TextDecoder().decode(remoteBytes) : null,
      sourceHash: local?.hash || null,
      remoteHash: remote?.hash || null,
      saved: local && isMigrationRecordCurrent(
        this.settings.migrations?.[path],
        this.settings.scope,
        local.hash,
        remote
      ) ? this.settings.migrations[path] : null
    };
  }
  async withMigrationLock(work) {
    while (this.syncing) {
      const active = this.syncDrain;
      if (!active)
        throw new Error("Cannot verify completion of the active sync");
      await active;
    }
    if (this.migrationBusy) {
      throw new Error("Another version preservation operation is in progress");
    }
    this.migrationBusy = true;
    try {
      return await work();
    } finally {
      this.migrationBusy = false;
      if (this.queued) {
        this.queued = false;
        this.schedule();
      }
    }
  }
  async preserveMigration(path) {
    return this.withMigrationLock(() => this.preserveMigrationUnlocked(path));
  }
  async preserveMigrationUnlocked(path) {
    if (this.historyHold) {
      throw new Error("Server history is not verified. Restore or reconnect to the original journal before saving copies.");
    }
    if (!this.ready() || !this.canShare(path) || this.syncing || this.settings.pending.some((operation) => operation.path === path || operation.toPath === path)) {
      throw new Error("Connection or a rename/delete of this document is busy; retry after sync");
    }
    if (!this.getMigrationIssues().some((issue) => issue.path === path)) {
      throw new Error("No unresolved collision on this path");
    }
    const source = await this.snapshotMigrationSource(path);
    const manifest = await this.api("/vaults/" + encodeURIComponent(this.settings.vaultId) + "/manifest");
    const remote = manifest.files.find((file) => file.path === path) || null;
    const existing = this.settings.migrations?.[path];
    const verifiedCopy = async (copyPath, expected) => {
      const file = this.app.vault.getAbstractFileByPath(copyPath);
      const serverCopy = manifest.files.find((item) => item.path === copyPath);
      return file instanceof import_obsidian.TFile && await this.localHash(file) === expected && serverCopy?.hash === expected && this.settings.baselines[copyPath]?.hash === expected;
    };
    if (isMigrationRecordCurrent(existing, this.settings.scope, source.hash, remote) && await verifiedCopy(existing.sourceCopy, source.hash) && (!remote || existing.remoteCopy && await verifiedCopy(existing.remoteCopy, remote.hash))) {
      return existing;
    }
    const remoteData = remote ? await this.remoteBytes(remote) : null;
    const sourceCopy = await this.ensureMigrationCopy(
      path,
      "device",
      this.settings.deviceId,
      source.data,
      source.hash,
      manifest.files
    );
    const remoteCopy = remote && remoteData ? await this.ensureMigrationCopy(
      path,
      "server",
      remote.generationId,
      isMarkdown(path) ? new TextDecoder().decode(remoteData) : remoteData,
      remote.hash,
      manifest.files
    ) : null;
    const record = {
      scope: this.settings.scope,
      path,
      sourceHash: source.hash,
      sourceCopy,
      remoteHash: remote?.hash || null,
      remoteCopy,
      remoteFileId: remote?.fileId || null,
      remoteGenerationId: remote?.generationId || null
    };
    this.settings.migrations ||= {};
    this.settings.migrations[path] = record;
    await this.persistSettings();
    return record;
  }
  async finishMigration(path) {
    return this.withMigrationLock(() => this.finishMigrationUnlocked(path));
  }
  async finishMigrationUnlocked(path) {
    if (this.historyHold) {
      throw new Error("Server history is not verified. The previous originals remain protected.");
    }
    const record = this.settings.migrations?.[path];
    if (!record || record.scope !== this.settings.scope || !record.remoteFileId || !record.remoteCopy || this.syncing || !this.ready() || this.openInEditor(path) || this.live.isManaged(path)) {
      throw new Error("Save both versions and close the original editor first");
    }
    const original = await this.snapshotMigrationSource(path);
    const backup = this.app.vault.getAbstractFileByPath(record.sourceCopy);
    const remoteBackup = this.app.vault.getAbstractFileByPath(record.remoteCopy);
    if (original.hash !== record.sourceHash || !(backup instanceof import_obsidian.TFile) || !(remoteBackup instanceof import_obsidian.TFile) || await this.localHash(backup) !== record.sourceHash || await this.localHash(remoteBackup) !== record.remoteHash || this.settings.baselines[record.sourceCopy]?.hash !== record.sourceHash || this.settings.baselines[record.remoteCopy]?.hash !== record.remoteHash) {
      throw new Error("A version changed; save both again before migrating");
    }
    const manifest = await this.api("/vaults/" + encodeURIComponent(this.settings.vaultId) + "/manifest");
    const remote = manifest.files.find((file) => file.path === path);
    const serverSourceCopy = manifest.files.find((file) => file.path === record.sourceCopy);
    const serverRemoteCopy = manifest.files.find((file) => file.path === record.remoteCopy);
    if (!remote || !isMigrationRecordCurrent(
      record,
      this.settings.scope,
      original.hash,
      remote
    ) || serverSourceCopy?.hash !== record.sourceHash || serverRemoteCopy?.hash !== record.remoteHash) {
      throw new Error("Server version changed; preserve the new version first");
    }
    await this.retireObsoleteStages(path);
    const afterRetirement = await this.api("/vaults/" + encodeURIComponent(this.settings.vaultId) + "/manifest");
    const stillCurrent = afterRetirement.files.find((file) => file.path === path);
    if (!stillCurrent || !isMigrationRecordCurrent(
      record,
      this.settings.scope,
      original.hash,
      stillCurrent
    )) {
      throw new Error("Server original changed during migration; copies retained for review");
    }
    const data = await this.remoteBytes(remote);
    await this.live.retireDocument?.(path);
    await this.writeLocal(path, isMarkdown(path) ? new TextDecoder().decode(data) : data);
    const changed = this.app.vault.getAbstractFileByPath(path);
    if (!(changed instanceof import_obsidian.TFile) || await this.localHash(changed) !== remote.hash) {
      throw new Error("Server original could not be verified after migration");
    }
    delete this.settings.yjsIds[path];
    this.saveBase(path, remote);
    this.recordResolution({
      path,
      action: "keep-server",
      sourceCopy: record.sourceCopy,
      remoteCopy: record.remoteCopy,
      resolvedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    await this.clearResolvedIssue(path);
    this.schedule();
  }
  async finishMigrationKeepLocal(path) {
    return this.withMigrationLock(() => this.finishMigrationKeepLocalUnlocked(path));
  }
  async finishMigrationKeepLocalUnlocked(path) {
    if (this.historyHold) {
      throw new Error("Server history is not verified. The previous originals remain protected.");
    }
    const record = this.settings.migrations?.[path];
    if (!record || record.scope !== this.settings.scope || !record.remoteFileId || !record.remoteCopy || this.syncing || !this.ready() || this.openInEditor(path) || this.live.isManaged(path)) {
      throw new Error("Save both versions and close the original editor first");
    }
    const original = await this.snapshotMigrationSource(path);
    const originalFile = this.app.vault.getAbstractFileByPath(path);
    const backup = this.app.vault.getAbstractFileByPath(record.sourceCopy);
    const remoteBackup = this.app.vault.getAbstractFileByPath(record.remoteCopy);
    if (!(originalFile instanceof import_obsidian.TFile) || original.hash !== record.sourceHash || !(backup instanceof import_obsidian.TFile) || !(remoteBackup instanceof import_obsidian.TFile) || await this.localHash(backup) !== record.sourceHash || await this.localHash(remoteBackup) !== record.remoteHash || this.settings.baselines[record.sourceCopy]?.hash !== record.sourceHash || this.settings.baselines[record.remoteCopy]?.hash !== record.remoteHash) {
      throw new Error("A version changed; save both again before migrating");
    }
    const manifest = await this.api("/vaults/" + encodeURIComponent(this.settings.vaultId) + "/manifest");
    const remote = manifest.files.find((file) => file.path === path);
    const serverSourceCopy = manifest.files.find((file) => file.path === record.sourceCopy);
    const serverRemoteCopy = manifest.files.find((file) => file.path === record.remoteCopy);
    if (!remote || !isMigrationRecordCurrent(
      record,
      this.settings.scope,
      original.hash,
      remote
    ) || serverSourceCopy?.hash !== record.sourceHash || serverRemoteCopy?.hash !== record.remoteHash) {
      throw new Error("Server version changed; preserve the new version first");
    }
    await this.retireObsoleteStages(path);
    const afterRetirement = await this.api("/vaults/" + encodeURIComponent(this.settings.vaultId) + "/manifest");
    const stillCurrent = afterRetirement.files.find((file) => file.path === path);
    if (!stillCurrent || !isMigrationRecordCurrent(
      record,
      this.settings.scope,
      original.hash,
      stillCurrent
    )) {
      throw new Error("Server original changed during migration; copies retained for review");
    }
    await this.live.retireDocument?.(path);
    delete this.settings.yjsIds[path];
    await this.persistSettings();
    if (stillCurrent.hash === original.hash) {
      this.saveBase(path, stillCurrent);
      await this.persistSettings();
    } else {
      await this.stageAndSend("modify", originalFile, {
        fileId: stillCurrent.fileId,
        generationId: stillCurrent.generationId,
        hash: stillCurrent.hash,
        revision: stillCurrent.revision
      });
    }
    if (this.settings.pendingWrites.some((item) => item.path === path) || this.settings.baselines[path]?.hash !== record.sourceHash) {
      throw new Error("Server did not yet confirm the device version as canonical; both copies remain retained.");
    }
    this.recordResolution({
      path,
      action: "keep-local",
      sourceCopy: record.sourceCopy,
      remoteCopy: record.remoteCopy,
      resolvedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    await this.clearResolvedIssue(path);
    this.schedule();
  }
  async resolveKeepBoth(path) {
    return this.withMigrationLock(() => this.resolveKeepBothUnlocked(path));
  }
  async resolveKeepBothUnlocked(path) {
    const record = this.settings.migrations?.[path];
    if (!record || record.scope !== this.settings.scope) {
      throw new Error("Save both versions first before clearing this item.");
    }
    if (!this.openInEditor(path) && !this.live.isManaged(path)) {
      try {
        await this.live.retireDocument?.(path);
      } catch {
      }
    }
    this.recordResolution({
      path,
      action: "keep-both",
      sourceCopy: record.sourceCopy,
      remoteCopy: record.remoteCopy,
      resolvedAt: (/* @__PURE__ */ new Date()).toISOString()
    });
    await this.clearResolvedIssue(path);
    this.schedule();
  }
  recordResolution(entry) {
    const current = Array.isArray(this.settings.resolutionHistory) ? this.settings.resolutionHistory : [];
    this.settings.resolutionHistory = [entry, ...current].slice(0, 100);
  }
  getResolutionHistory() {
    return Array.isArray(this.settings.resolutionHistory) ? this.settings.resolutionHistory : [];
  }
  async clearResolvedIssue(path) {
    if (this.settings.migrations?.[path]) {
      delete this.settings.migrations[path];
    }
    this.settings.syncIssues = (this.settings.syncIssues || []).filter((issue) => issue.path !== path);
    await this.persistSettings();
    const remaining = this.getMigrationIssues().length;
    this.showStatus(remaining ? remaining + (remaining === 1 ? " item needs review" : " items need review") : "Synced \xB7 server acknowledged");
  }
  currentParticipants() {
    const path = this.app.workspace.getActiveFile()?.path || null;
    return {
      path,
      peers: this.live.participants(path)
    };
  }
  jumpToParticipant(path, id2) {
    return this.live.jumpToParticipant(path, id2);
  }
  onunload() {
    this.migrationModal?.close();
    this.migrationModal = null;
    this.undoReviewModal?.close();
    this.undoReviewModal = null;
    this.mobileMenu?.close();
    this.unmountMobileNavbar?.();
    this.mobileActions = null;
    this.stopped = true;
    this.live.disconnected();
    void this.live.dispose();
    this.socket?.close();
    if (this.timer !== null)
      window.clearTimeout(this.timer);
    if (this.reconnectTimer !== null)
      window.clearTimeout(this.reconnectTimer);
  }
  async getSavedSecret() {
    const secrets = this.app.secretStorage;
    if (!secrets || !this.settings.vaultId || !this.matchesScope())
      return "";
    try {
      return secrets.getSecret(await scopedSecretId(this.settings.scope)) || "";
    } catch {
      return "";
    }
  }
  async connectToServer(draft) {
    const attempt = ++this.connectionAttempt;
    let target;
    try {
      const link = parseJoinLink(draft.serverUrl);
      let vault = link.vaultId || draft.vaultId.trim();
      if (!vault) {
        const suggestion = await (0, import_obsidian.requestUrl)({
          url: link.origin + "/api/sync/v1/link",
          method: "GET",
          throw: false
        });
        const vaults = suggestion?.status === 200 && Array.isArray(suggestion.json?.vaults) ? suggestion.json.vaults : [];
        if (vaults.length !== 1) {
          return {
            ok: false,
            message: vaults.length > 1 ? "Choose the Vault you want to connect to." : "No Vault could be detected. Check Tailscale or specify the Vault in Advanced settings.",
            availableVaults: vaults.length > 1 ? vaults : void 0
          };
        }
        vault = vaults[0];
      }
      target = validateConnection({
        serverUrl: link.origin,
        vaultId: vault,
        token: draft.token
      }, "", true);
    } catch (error) {
      return { ok: false, message: error.message };
    }
    const switching = !!this.settings.scope && this.settings.scope !== target.scope;
    if (switching && (this.settings.pending.length || this.settings.pendingWrites.length)) {
      return {
        ok: false,
        message: "Unsent local operations exist for the old Vault. Finish syncing those changes before switching servers."
      };
    }
    let session;
    let selectedToken = target.token;
    try {
      const endpoint = target.origin + "/api/sync/v1/vaults/" + encodeURIComponent(target.vaultId) + "/session";
      const verify = (token) => (0, import_obsidian.requestUrl)({
        url: endpoint,
        method: "GET",
        throw: false,
        headers: token ? { Authorization: "Bearer " + token } : {}
      });
      let response = await verify(selectedToken);
      const fallback = target.scope === this.settings.scope ? this.token || await this.getSavedSecret() : "";
      if (response.status === 401 && !selectedToken && /^ignis_dev_[A-Za-z0-9_-]{43}$/.test(fallback)) {
        selectedToken = fallback;
        response = await verify(selectedToken);
      }
      const error = sessionError(response.status, response.json, target.vaultId);
      if (error) {
        return { ok: false, message: response.status === 401 && !selectedToken ? "Tailscale identity was not recognized for this Vault. Check Tailscale, or use a device token under Advanced settings." : error };
      }
      session = response.json;
      if (!session.journalLineage) {
        if (!switching && this.settings.journalLineage) {
          await this.pauseJournal("unsupported");
        }
        return {
          ok: false,
          message: "Ignis Server must be updated before a safe synchronization connection. Local files remain unchanged."
        };
      }
      if (!selectedToken && session.auth !== "tailnet") {
        return { ok: false, message: "Server did not confirm Tailscale authentication." };
      }
      if (session.contentScope !== void 0 && !["all", "markdown-only"].includes(session.contentScope)) {
        return { ok: false, message: "Server returned an unsupported content scope." };
      }
      if (session.mediaBypassExtensions !== void 0) {
        try {
          (0, import_media_bypass2.normalizeMediaBypassExtensions)(session.mediaBypassExtensions);
        } catch {
          return { ok: false, message: "Server returned unsupported media bypass extensions." };
        }
      }
    } catch {
      return {
        ok: false,
        message: "Cannot reach the Ignis server. Check the HTTPS address, Tailscale connection and whether the Mac server is running."
      };
    }
    if (this.stopped || attempt !== this.connectionAttempt) {
      return { ok: false, message: "The connection check was interrupted. Try again." };
    }
    if (!switching && this.settings.journalLineage && session.journalLineage !== this.settings.journalLineage) {
      await this.pauseJournal("changed");
      return { ok: false, message: journalHoldExplanation("changed") };
    }
    const incomingScope = session.contentScope || "all";
    if (incomingScope !== this.settings.contentScope && !switching) {
      const ineligible = [
        ...(this.settings.pending || []).map((entry) => entry.path),
        ...(this.settings.pendingWrites || []).map((entry) => entry.path)
      ].filter((file) => !(0, import_content_scope2.createContentScope)(incomingScope).allowsPath(file));
      if (ineligible.length) {
        return { ok: false, message: "The server's file scope changed while local operations are pending. Review unsent files before switching." };
      }
    }
    const oldSocket = this.socket;
    this.socket = null;
    oldSocket?.close();
    this.live.disconnected();
    if (switching) {
      this.settings.archivedScopes.push({
        scope: this.settings.scope,
        journalLineage: this.settings.journalLineage,
        journalProof: this.settings.journalProof,
        cursor: this.settings.cursor,
        tombstoneProofs: this.settings.tombstoneProofs,
        baselines: this.settings.baselines,
        pending: this.settings.pending,
        pendingWrites: this.settings.pendingWrites,
        syncIssues: this.settings.syncIssues,
        yjsIds: this.settings.yjsIds
      });
      this.settings.cursor = 0;
      this.settings.journalLineage = "";
      this.settings.journalProof = "";
      this.settings.tombstoneProofs = {};
      this.settings.baselines = {};
      this.settings.pending = [];
      this.settings.pendingWrites = [];
      this.settings.syncIssues = [];
      this.settings.yjsIds = {};
    }
    this.settings.serverUrl = target.origin;
    this.settings.authMode = selectedToken ? "device" : "tailnet";
    this.settings.vaultId = target.vaultId;
    this.settings.scope = target.scope;
    if (switching || !this.settings.journalLineage && this.settings.cursor === 0 && !Object.keys(this.settings.baselines).length && !Object.keys(this.settings.yjsIds).length) {
      this.settings.journalLineage = session.journalLineage;
    }
    this.settings.deviceId = session.deviceId;
    this.settings.contentScope = incomingScope;
    this.settings.serverMediaBypassExtensions = [
      ...(0, import_media_bypass2.normalizeMediaBypassExtensions)(session.mediaBypassExtensions || [])
    ];
    this.rebuildFileScope();
    this.token = selectedToken;
    if (switching)
      await this.live.resetForConnection();
    const durability = selectedToken ? await persistScopedDeviceCredential(
      this.app.secretStorage,
      await scopedSecretId(target.scope),
      selectedToken
    ) : "verified";
    const memoryOnly = durability !== "verified";
    this.credentialDurability = durability;
    await this.persistSettings();
    this.authBlocked = false;
    this.needsReload = false;
    this.retryCount = 0;
    this.connectSocket();
    this.schedule();
    this.showStatus("Connected \xB7 " + target.vaultId);
    return {
      ok: true,
      message: (selectedToken ? "Connected" : "Connected through Tailscale") + " to " + target.vaultId + " as " + (session.label || session.deviceId.slice(0, 8)) + (durability === "session-only" ? ". Secure storage did not confirm the token; keep a safe copy for reconnecting after restart." : durability === "unverified" ? ". Token storage could not be verified across restart; keep a safe copy." : ".") + (effectiveContentScope(
        incomingScope,
        this.settings.deviceContentScope || "follow-server"
      ) === "markdown-only" ? " Markdown-only sharing; images and videos stay local." : ""),
      memoryOnly
    };
  }
  async saveSettings() {
    await this.persistSettings();
  }
  connectionSummary() {
    return {
      ready: this.ready(),
      vaultId: this.settings.vaultId,
      deviceId: this.settings.deviceId
    };
  }
  journalRecoveryInfo() {
    return this.historyHold ? {
      message: journalHoldMessage(this.historyHold),
      explanation: journalHoldExplanation(this.historyHold)
    } : null;
  }
  async recheckJournal() {
    if (!this.ready())
      return {
        ok: false,
        message: "Verify the Vault connection before checking server history."
      };
    try {
      const manifest = await this.api("/vaults/" + encodeURIComponent(this.settings.vaultId) + "/manifest");
      if (!await this.verifyJournal(manifest, this.settings.cursor)) {
        return { ok: false, message: this.journalRecoveryInfo()?.explanation || "Server history is not verified. Local originals are retained." };
      }
      if (!this.socket)
        this.connectSocket();
      this.schedule();
      return { ok: true, message: "Server history verified. Checking pending files and collaborative save receipts." };
    } catch {
      this.showStatus(this.historyHold ? journalHoldMessage(this.historyHold) : "Offline \xB7 local Vault retained");
      return { ok: false, message: this.authBlocked ? "The server rejected this device identity. Reauthorize the Connector; local originals and pending work are retained." : "Cannot reach the server to verify its history. Local files are unchanged." };
    }
  }
  currentScope() {
    return validServerUrl(this.settings.serverUrl) + "|" + this.settings.vaultId;
  }
  matchesScope() {
    try {
      return this.settings.scope === this.currentScope();
    } catch {
      return false;
    }
  }
  ready() {
    return !!(!this.authBlocked && !this.needsReload && this.matchesScope() && this.settings.vaultId && (this.settings.authMode === "tailnet" && !!this.settings.deviceId || /^ignis_dev_[A-Za-z0-9_-]{43}$/.test(this.token)));
  }
  onSyncStatus(listener) {
    this.statusObservers.add(listener);
    return () => {
      this.statusObservers.delete(listener);
    };
  }
  showStatus(status) {
    this.statusText = status;
    this.renderStatus();
    const visible = this.getCurrentStatus();
    for (const listener of this.statusObservers) {
      try {
        listener(visible);
      } catch {
      }
    }
  }
  renderStatus() {
    const shown = this.getCurrentStatus();
    const path = this.app?.workspace?.getActiveFile?.()?.path || null;
    const composition = this.live?.compositionState?.(path);
    const compact = this.historyHold ? shown : composition?.composing ? mobileUiLanguage() === "ja" ? composition.peerEditWaiting ? "\u7AF6\u5408\u4FDD\u7559\u4E2D \xB7 IME\u672A\u78BA\u5B9A" : "IME\u5909\u63DB\u4E2D \xB7 \u672A\u78BA\u5B9A" : composition.peerEditWaiting ? "Peer edit waiting \xB7 IME draft" : "IME draft \xB7 not confirmed" : shown;
    if (this.status) {
      this.status.setText("Ignis: " + compact);
      this.status.setAttribute?.("aria-label", "Ignis: " + shown + " \xB7 review sync status");
      this.status.setAttribute?.("title", "Ignis: " + shown + " \xB7 click to review");
    }
    this.collaborationRibbon?.setAttribute("aria-label", "Ignis: " + shown + " \xB7 open collaborators and sync status");
    this.collaborationRibbon?.setAttribute("title", "Ignis: " + shown);
    if (this.mobileConnection) {
      const projection = nativeConnectionState(
        shown,
        this.ready(),
        this.socket?.readyState === WebSocket.OPEN,
        mobileUiLanguage()
      );
      this.mobileActions?.setAttribute("data-connection", projection.kind);
      this.mobileConnection.setAttribute(
        "aria-label",
        "Ignis: " + projection.label + " \xB7 " + mobileUiCopy().openActions
      );
      this.mobileConnection.setAttribute("title", "Ignis: " + shown);
      if (this.mobileConnectionDot) {
        this.mobileConnectionDot.style.backgroundColor = {
          connected: "#28a46e",
          syncing: "#d3a440",
          offline: "var(--text-muted)",
          error: "#da5b5b"
        }[projection.kind];
      }
      this.mobileMenu?.refreshStatus();
    }
  }
  schedule() {
    if (this.timer !== null)
      window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => {
      this.timer = null;
      void this.syncNow();
    }, 450);
  }
  url(path) {
    return validServerUrl(this.settings.serverUrl) + "/api/sync/v1" + path;
  }
  async deviceRequest(path, method = "GET", body, allowNotFound = false) {
    const response = await (0, import_obsidian.requestUrl)({
      url: this.url(path),
      method,
      throw: false,
      headers: {
        ...this.settings.authMode !== "tailnet" ? { Authorization: "Bearer " + this.token } : {},
        ...method !== "GET" && this.settings.journalLineage ? { "X-Ignis-Journal-Lineage": this.settings.journalLineage } : {},
        ...method !== "GET" && this.settings.journalLineage && /^[a-f0-9]{64}$/.test(this.settings.journalProof || "") && Number.isSafeInteger(this.settings.cursor) ? {
          "X-Ignis-Journal-Cursor": String(this.settings.cursor),
          "X-Ignis-Journal-Proof": this.settings.journalProof
        } : {},
        ...body ? { "Content-Type": "application/json" } : {}
      },
      ...body ? { body: JSON.stringify(body) } : {}
    });
    if (response.status === 401) {
      this.authBlocked = true;
      this.live.disconnected();
      this.socket?.close();
      this.showStatus("Device revoked or no longer authorized");
      throw new Error("Sync device authorization rejected");
    }
    if (response.status >= 400 && !(allowNotFound && response.status === 404)) {
      const code = typeof response.json?.code === "string" ? response.json.code : "";
      if (code === "JOURNAL_LINEAGE_MISMATCH") {
        await this.pauseJournal("changed");
      } else if (code === "JOURNAL_CHECKPOINT_MISMATCH") {
        await this.pauseJournal("diverged");
      }
      throw new SyncHttpError(response.status, code);
    }
    return response;
  }
  async api(path, method = "GET", body) {
    return (await this.deviceRequest(path, method, body)).json;
  }
  async sendOperation(body) {
    return this.api(
      "/vaults/" + encodeURIComponent(this.settings.vaultId) + "/operations",
      "POST",
      body
    );
  }
  connectSocket() {
    if (this.stopped)
      return;
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    this.live.disconnected();
    const previous = this.socket;
    this.socket = null;
    previous?.close();
    if (!this.ready())
      return;
    try {
      const base = new URL(validServerUrl(this.settings.serverUrl));
      base.protocol = base.protocol === "https:" ? "wss:" : "ws:";
      base.pathname = "/ws";
      base.searchParams.set("vault", this.settings.vaultId);
      const socket = new WebSocket(base.toString());
      const scope = this.settings.scope;
      const token = this.token;
      let authorized = false;
      this.socket = socket;
      socket.onopen = () => {
        if (this.socket !== socket || this.stopped || !this.ready() || this.settings.scope !== scope || this.token !== token) {
          socket.close();
          return;
        }
        socket.send(JSON.stringify({
          channel: "sync",
          type: "auth",
          ...this.settings.authMode !== "tailnet" ? { token } : {}
        }));
      };
      socket.onmessage = (event) => {
        if (this.socket !== socket || this.stopped || !this.ready())
          return;
        try {
          const message = JSON.parse(event.data);
          if (message.channel === "collab") {
            if (authorized && !this.historyHold)
              void this.live.handle(message);
          } else if (message.channel === "sync") {
            if (message.type === "ready") {
              if (message.vaultId !== this.settings.vaultId) {
                this.authBlocked = true;
                this.showStatus("Server returned the wrong Vault");
                socket.close();
                return;
              }
              if (typeof message.deviceId !== "string" || this.settings.deviceId && message.deviceId !== this.settings.deviceId) {
                this.authBlocked = true;
                this.showStatus("Server returned the wrong device identity");
                socket.close();
                return;
              }
              void (async () => {
                if (!message.journalLineage || this.settings.journalLineage && message.journalLineage !== this.settings.journalLineage) {
                  await this.pauseJournal(message.journalLineage ? "changed" : "unsupported");
                  return;
                }
                const manifest = await this.api("/vaults/" + encodeURIComponent(this.settings.vaultId) + "/manifest");
                if (this.socket !== socket || this.stopped || this.settings.scope !== scope || this.token !== token)
                  return;
                if (manifest.journalLineage !== message.journalLineage) {
                  await this.pauseJournal("changed");
                  return;
                }
                if (!await this.verifyJournal(manifest, this.settings.cursor))
                  return;
                if (this.socket !== socket || this.stopped)
                  return;
                authorized = true;
                this.retryCount = 0;
                this.live.connected();
                this.schedule();
              })().catch((error) => {
                if (this.socket !== socket)
                  return;
                this.lastError = String(error);
                this.showStatus("Server identity verification failed \xB7 local notes retained");
                socket.close(1e3, "Identity verification failed");
              });
            }
            if (message.type === "changed")
              this.schedule();
            if (message.type === "auth-error") {
              this.authBlocked = true;
              this.live.disconnected();
              this.showStatus("Authorization failed");
              socket.close();
            }
          }
        } catch {
        }
      };
      socket.onerror = () => {
        if (this.socket === socket)
          this.showStatus("Offline \xB7 local Vault retained");
      };
      socket.onclose = (event) => {
        if (this.socket === socket) {
          this.live.disconnected();
          this.socket = null;
          if (this.historyHold) {
            this.showStatus(journalHoldMessage(this.historyHold));
            return;
          }
          const result = classifySyncSocketClose(event.code, event.reason);
          this.showStatus(result.status);
          if (result.terminal) {
            this.authBlocked = true;
            return;
          }
          if (!this.stopped && this.ready())
            this.retryConnection();
        }
      };
    } catch (error) {
      this.lastError = String(error);
    }
  }
  retryConnection() {
    if (this.reconnectTimer !== null || this.stopped || !this.ready())
      return;
    const delay = Math.min(3e4, 1e3 * 2 ** Math.min(this.retryCount++, 5));
    this.reconnectTimer = window.setTimeout(() => this.connectSocket(), delay);
  }
  recoverConnection() {
    if (this.stopped || !this.ready())
      return;
    this.connectSocket();
    this.schedule();
  }
  openInEditor(path) {
    return this.app.workspace.getLeavesOfType("markdown").some((leaf) => leaf.view.file?.path === path);
  }
  async openOriginalMatchesDisk(path, file) {
    const leaves = this.app.workspace.getLeavesOfType("markdown").filter((leaf) => leaf.view.file?.path === path);
    if (!leaves.length)
      return !this.live.isManaged(path);
    const buffers = leaves.map((leaf) => leaf.view.editor?.getValue?.());
    if (buffers.some((value) => typeof value !== "string"))
      return false;
    const saved = await this.app.vault.read(file);
    return buffers.every((value) => value === saved);
  }
  localFiles() {
    return new Map(this.app.vault.getFiles().filter((file) => this.canShare(file.path)).map((file) => [file.path, file]));
  }
  async localHash(file) {
    if (file.stat.size > MAX_FILE_BYTES)
      return null;
    return sha256(isMarkdown(file.path) ? textEncoder.encode(await this.app.vault.read(file)) : new Uint8Array(await this.app.vault.readBinary(file)));
  }
  async remoteBytes(remote) {
    if (remote.size > MAX_FILE_BYTES)
      throw new Error("File exceeds mobile-safe sync limit");
    const response = await this.deviceRequest(
      "/vaults/" + encodeURIComponent(this.settings.vaultId) + "/files/" + encodeURIComponent(remote.fileId)
    );
    const bytes = new Uint8Array(response.arrayBuffer);
    if (bytes.length !== remote.size || await sha256(bytes) !== remote.hash) {
      throw new Error("Remote content size/hash mismatch");
    }
    return response.arrayBuffer;
  }
  async payloadFor(file) {
    if (file.stat.size > MAX_FILE_BYTES)
      throw new Error("Local file exceeds mobile-safe sync limit");
    if (isMarkdown(file.path)) {
      return { content: await this.app.vault.read(file) };
    }
    const stat = async () => {
      const current = this.app.vault.getAbstractFileByPath(file.path);
      if (!(current instanceof import_obsidian.TFile))
        return null;
      const actual = typeof this.app.vault.adapter?.stat === "function" ? await this.app.vault.adapter.stat(file.path) : current.stat;
      return actual && typeof actual.size === "number" && typeof actual.mtime === "number" ? { size: actual.size, mtime: actual.mtime } : null;
    };
    const bytes = await readQuiescentBinary({
      stat,
      read: async () => new Uint8Array(await this.app.vault.readBinary(file)),
      wait: () => new Promise((resolve) => window.setTimeout(resolve, 700)),
      maxBytes: MAX_FILE_BYTES
    });
    if (!bytes)
      throw new AttachmentStillWriting("Attachment is still changing: " + file.path);
    return { contentBase64: encodeBase64(bytes) };
  }
  async writeLocal(path, data) {
    this.quiet.add(path);
    try {
      let parent = "";
      for (const segment of path.split("/").slice(0, -1)) {
        parent = parent ? parent + "/" + segment : segment;
        const existing = this.app.vault.getAbstractFileByPath(parent);
        if (existing === null)
          await this.app.vault.createFolder(parent);
        else if (existing instanceof import_obsidian.TFile) {
          throw new Error("Parent folder occupied by file: " + parent);
        }
      }
      const file = this.app.vault.getAbstractFileByPath(path);
      if (file instanceof import_obsidian.TFile) {
        if (typeof data === "string")
          await this.app.vault.modify(file, data);
        else
          await this.app.vault.modifyBinary(file, data);
      } else if (file === null) {
        if (typeof data === "string")
          await this.app.vault.create(path, data);
        else
          await this.app.vault.createBinary(path, data);
      } else
        throw new Error("Path occupied by a folder: " + path);
    } finally {
      window.setTimeout(() => this.quiet.delete(path), 1e3);
    }
  }
  saveBase(path, file) {
    this.settings.baselines[path] = {
      fileId: file.fileId,
      generationId: file.generationId,
      hash: file.hash || "",
      revision: "revision" in file ? file.revision : 0
    };
  }
  async replayPending() {
    const deferred = [];
    for (const pending of [...this.settings.pending]) {
      if (!this.settings.pending.some((item) => item.opId === pending.opId))
        continue;
      if (deferred.some((item) => pendingDependent(item, pending))) {
        deferred.push(pending);
        continue;
      }
      if (!this.canShare(pending.path) || pending.toPath && !this.canShare(pending.toPath)) {
        throw new Error("An excluded file has an unsent rename/delete; review before syncing");
      }
      try {
        const result = await this.sendOperation(pending);
        acknowledgePending(this.settings, result);
        this.observeOperationReceipt(result.seq);
        if (pending.toPath) {
          this.live.rejoinPath(pending.toPath);
        }
        this.outboundFailures.delete(pending.opId);
        await this.persistSettings();
      } catch (error) {
        if (!isReviewableConflict(error))
          throw error;
        this.outboundFailures.set(pending.opId, error.code);
        deferred.push(pending);
      }
    }
  }
  async retireObsoleteStages(path) {
    const vaultId = encodeURIComponent(this.settings.vaultId);
    for (const staged of [...this.settings.pendingWrites]) {
      if (staged.path !== path)
        continue;
      const result = await this.api(
        "/vaults/" + vaultId + "/operations/" + encodeURIComponent(staged.opId) + "/abandon",
        "POST"
      );
      if (result.status !== "abandoned" || result.opId !== staged.opId) {
        throw new Error("A queued operation reached the server; resync and compare versions again");
      }
      const index = this.settings.pendingWrites.findIndex((item) => item.opId === staged.opId);
      if (index >= 0) {
        this.settings.pendingWrites.splice(index, 1);
        this.outboundFailures.delete(staged.opId);
        await this.persistSettings();
      }
    }
  }
  async replayWrites() {
    const vaultId = encodeURIComponent(this.settings.vaultId);
    for (const staged of [...this.settings.pendingWrites]) {
      if (!this.settings.pendingWrites.some((item) => item.opId === staged.opId))
        continue;
      if (!this.canShare(staged.path)) {
        throw new Error("An excluded file has an unsent write; review before syncing");
      }
      try {
        const receiptResponse = await this.deviceRequest(
          "/vaults/" + vaultId + "/operations/" + encodeURIComponent(staged.opId),
          "GET",
          void 0,
          true
        );
        let receipt;
        if (receiptResponse.status === 200) {
          receipt = receiptResponse.json;
        } else if (receiptResponse.status === 404) {
          const local = this.app.vault.getAbstractFileByPath(staged.path);
          if (!(local instanceof import_obsidian.TFile) || await this.localHash(local) !== staged.localHash) {
            const outcome = await this.api(
              "/vaults/" + vaultId + "/operations/" + encodeURIComponent(staged.opId) + "/abandon",
              "POST"
            );
            if (outcome.status === "committed" && outcome.receipt) {
              receipt = outcome.receipt;
            } else if (outcome.status === "abandoned" && outcome.opId === staged.opId) {
              this.settings.pendingWrites.splice(
                this.settings.pendingWrites.findIndex((item) => item.opId === staged.opId),
                1
              );
              this.outboundFailures.delete(staged.opId);
              await this.persistSettings();
              this.queued = true;
              continue;
            } else {
              throw new Error("Server did not confirm the obsolete operation was rejected");
            }
          } else {
            receipt = await this.sendOperation({
              opId: staged.opId,
              type: staged.type,
              path: staged.path,
              ...staged.content !== void 0 ? { content: staged.content } : { contentBase64: staged.contentBase64 },
              ...staged.type === "modify" ? {
                fileId: staged.fileId,
                generationId: staged.generationId,
                baseHash: staged.baseHash
              } : {}
            });
          }
        } else {
          throw new Error("Could not verify staged write receipt: HTTP " + receiptResponse.status);
        }
        acknowledgeWrite(this.settings.pendingWrites, receipt);
        this.observeOperationReceipt(receipt.seq);
        this.saveBase(staged.path, receipt);
        this.outboundFailures.delete(staged.opId);
        await this.persistSettings();
      } catch (error) {
        if (!isReviewableConflict(error))
          throw error;
        this.outboundFailures.set(staged.opId, error.code);
      }
    }
  }
  async stageAndSend(type, file, base) {
    if (!this.canShare(file.path))
      return;
    const payload = await this.payloadFor(file);
    const bytes = "content" in payload ? textEncoder.encode(payload.content) : Uint8Array.from(atob(payload.contentBase64), (ch) => ch.charCodeAt(0));
    const digest = await sha256(bytes);
    const staged = stageWrite(this.settings.pendingWrites, {
      type,
      path: file.path,
      opId: crypto.randomUUID(),
      ...payload,
      localHash: digest,
      ...base ? {
        fileId: base.fileId,
        generationId: base.generationId,
        baseHash: base.hash
      } : {}
    });
    await this.persistSettings();
    if (staged.localHash !== digest) {
      throw new Error("Another staged version exists for " + file.path);
    }
    await this.replayWrites();
  }
  async verifyJournal(manifest, startingCursor) {
    const tracked = Object.entries(this.settings.baselines).filter(([path]) => this.canShare(path)).map(([path, entry]) => ({
      path,
      fileId: entry.fileId,
      generationId: entry.generationId
    }));
    const liveGenerations = Object.entries(this.settings.yjsIds).filter(([path]) => this.canShare(path)).map(([, id2]) => id2);
    const assessment = assessJournalTrust({
      pinnedLineage: this.settings.journalLineage,
      remoteLineage: manifest.journalLineage,
      cursor: startingCursor,
      remoteSeq: manifest.vaultSeq,
      tracked,
      liveGenerations,
      remoteFiles: manifest.files
    });
    if (assessment.state === "trusted") {
      if (this.settings.journalProof) {
        let witness = manifest.headProof;
        if (manifest.vaultSeq !== startingCursor) {
          const exact = await this.api("/vaults/" + encodeURIComponent(this.settings.vaultId) + "/checkpoint?seq=" + startingCursor);
          witness = exact.journalLineage === manifest.journalLineage && exact.seq === startingCursor ? exact.proof : null;
        }
        if (!journalProofMatches(this.settings.journalProof, witness)) {
          await this.pauseJournal("diverged");
          return false;
        }
      }
      const priorHold = this.historyHold;
      this.historyHold = null;
      if (assessment.newlyPinned)
        this.settings.journalLineage = assessment.lineage;
      if (priorHold) {
        this.settings.syncIssues = (this.settings.syncIssues || []).filter((issue) => !issue.reason.startsWith("Server journal identity requires review"));
      }
      if (assessment.newlyPinned || priorHold)
        await this.persistSettings();
      if (priorHold)
        this.showStatus("History verified \xB7 waiting for sync confirmation");
      return true;
    }
    await this.pauseJournal(assessment.reason);
    return false;
  }
  async pauseJournal(reason) {
    this.historyHold = reason;
    this.live.disconnected();
    const tracked = Object.keys(this.settings.baselines).filter((path) => this.canShare(path));
    const affected = /* @__PURE__ */ new Set([
      ...tracked,
      ...Object.keys(this.settings.yjsIds).filter((path) => this.canShare(path)),
      ...(this.settings.pending || []).map((entry) => entry.path),
      ...(this.settings.pendingWrites || []).map((entry) => entry.path)
    ]);
    const previousIssues = (this.settings.syncIssues || []).filter((issue) => !issue.reason.startsWith("Server journal identity requires review"));
    this.settings.syncIssues = [
      ...previousIssues,
      ...[...affected].filter((path) => !previousIssues.some((issue) => issue.path === path)).map((path) => ({
        path,
        reason: "Server journal identity requires review; local original retained"
      }))
    ];
    this.lastError = journalHoldExplanation(reason);
    this.showStatus(journalHoldMessage(reason));
    await this.persistSettings();
    this.socket?.close(1e3, "Server history review required");
  }
  async syncNow() {
    if (!this.ready())
      return;
    if (this.migrationBusy) {
      this.queued = true;
      return;
    }
    if (this.syncing) {
      this.queued = true;
      return;
    }
    this.syncing = true;
    this.syncDrain = new Promise((resolve) => {
      this.releaseSyncDrain = resolve;
    });
    let unsettledAttachments = 0;
    this.showStatus("Syncing");
    try {
      const startingCursor = this.settings.cursor;
      const vaultId = encodeURIComponent(this.settings.vaultId);
      if (this.settings.pending.length || this.settings.pendingWrites.length) {
        const preflight = await this.api("/vaults/" + vaultId + "/manifest");
        if (!await this.verifyJournal(preflight, startingCursor))
          return;
      }
      await this.replayWrites();
      await this.replayPending();
      const baselineAtManifest = Object.fromEntries(
        Object.entries(this.settings.baselines).map(([path, base]) => [path, { ...base }])
      );
      const manifest = await this.api("/vaults/" + vaultId + "/manifest");
      if (!await this.verifyJournal(manifest, startingCursor))
        return;
      this.showStatus("Syncing \xB7 history " + startingCursor + "/" + manifest.vaultSeq);
      const changes = await readChangesThrough(
        startingCursor,
        manifest.vaultSeq,
        async (since, limit) => {
          const page = await this.api("/vaults/" + vaultId + "/changes?since=" + since + "&limit=" + limit);
          const entries = page.changes;
          const latest = entries?.[entries.length - 1]?.seq;
          if (Number.isSafeInteger(latest)) {
            this.showStatus("Syncing \xB7 history " + Math.min(latest, manifest.vaultSeq) + "/" + manifest.vaultSeq);
          }
          return page;
        }
      );
      this.settings.tombstoneProofs = retainDeletionProofs(
        this.settings.tombstoneProofs || {},
        baselineAtManifest,
        changes
      );
      await this.persistSettings();
      const local = this.localFiles();
      const remotePaths = /* @__PURE__ */ new Set();
      const conflicts = [];
      const report = (path, reason) => conflicts.push({ path, reason });
      const protectedOriginals = new Set(
        (this.settings.syncIssues || []).filter((issue) => migrationNeedsPreservation(issue.reason)).map((issue) => issue.path)
      );
      const totalRemote = manifest.files.filter((file) => this.canShare(file.path)).length;
      let checkedRemote = 0;
      let downloadedRemote = 0;
      const updateRemoteProgress = () => this.showStatus("Syncing \xB7 checking files " + checkedRemote + "/" + totalRemote + " \xB7 " + downloadedRemote + " downloaded");
      if (totalRemote)
        updateRemoteProgress();
      for (const remote of manifest.files) {
        if (!this.canShare(remote.path))
          continue;
        checkedRemote++;
        if (checkedRemote === 1 || checkedRemote % 25 === 0 || checkedRemote === totalRemote)
          updateRemoteProgress();
        remotePaths.add(remote.path);
        if (remote.size > MAX_FILE_BYTES) {
          report(remote.path, "Attachment exceeds preview size limit");
          continue;
        }
        if (this.live.isManaged(remote.path))
          continue;
        const oldEntry = Object.entries(this.settings.baselines).find(
          ([name, state]) => name !== remote.path && state.fileId === remote.fileId
        );
        if (oldEntry && !this.settings.baselines[remote.path]) {
          const [oldPath, oldBase] = oldEntry;
          const previousLocal = local.get(oldPath);
          const targetLocal = local.get(remote.path);
          const isClean = previousLocal && await this.localHash(previousLocal) === oldBase.hash;
          if (!isClean || targetLocal || this.openInEditor(oldPath)) {
            report(remote.path, "Remote move requires review");
            continue;
          }
          this.quiet.add(oldPath);
          this.quiet.add(remote.path);
          try {
            await this.app.vault.rename(previousLocal, remote.path);
            local.delete(oldPath);
            local.set(remote.path, previousLocal);
            this.settings.baselines[remote.path] = oldBase;
            delete this.settings.baselines[oldPath];
            const yjsId = this.settings.yjsIds[oldPath];
            if (yjsId) {
              this.settings.yjsIds[remote.path] = yjsId;
              delete this.settings.yjsIds[oldPath];
            }
            this.live.relocate(oldPath, remote.path);
          } finally {
            window.setTimeout(() => {
              this.quiet.delete(oldPath);
              this.quiet.delete(remote.path);
            }, 1e3);
          }
        }
        const existing = local.get(remote.path);
        const base = this.settings.baselines[remote.path];
        const localDigest = existing ? await this.localHash(existing) : null;
        if (base && (base.fileId !== remote.fileId || base.generationId !== remote.generationId)) {
          report(remote.path, "Replaced document generation");
          continue;
        }
        if (!existing) {
          if (base) {
            report(remote.path, "Local deletion unresolved");
            continue;
          }
          if (await this.app.vault.adapter?.exists?.(remote.path)) {
            report(remote.path, "Local path exists outside Obsidian index; original retained");
            continue;
          }
          const data = await this.remoteBytes(remote);
          await this.writeLocal(remote.path, isMarkdown(remote.path) ? new TextDecoder().decode(data) : data);
          this.saveBase(remote.path, remote);
          downloadedRemote++;
          if (downloadedRemote === 1 || downloadedRemote % 10 === 0) {
            updateRemoteProgress();
          }
        } else if (!base) {
          if (localDigest === remote.hash) {
            if (this.settings.pendingWrites.some((item) => item.path === remote.path && item.type === "create")) {
              await this.retireObsoleteStages(remote.path);
            }
            this.saveBase(remote.path, remote);
          } else
            report(remote.path, "Existing on both devices");
        } else if (localDigest === null) {
          report(remote.path, "Size limit");
        } else if (localDigest === remote.hash) {
          this.saveBase(remote.path, remote);
        } else if (localDigest !== base.hash && remote.hash !== base.hash) {
          report(remote.path, "Concurrent edit");
        } else if (localDigest !== base.hash) {
          if (this.openInEditor(remote.path)) {
            report(remote.path, "Open editor; file-level write deferred");
            continue;
          }
          try {
            await this.stageAndSend("modify", existing, base);
          } catch (error) {
            if (!(error instanceof AttachmentStillWriting))
              throw error;
            unsettledAttachments++;
          }
        } else {
          if (this.openInEditor(remote.path)) {
            report(remote.path, "Open editor");
            continue;
          }
          const data = await this.remoteBytes(remote);
          await this.writeLocal(remote.path, isMarkdown(remote.path) ? new TextDecoder().decode(data) : data);
          this.saveBase(remote.path, remote);
          downloadedRemote++;
          if (downloadedRemote === 1 || downloadedRemote % 10 === 0) {
            updateRemoteProgress();
          }
        }
        await this.persistSettings();
      }
      const firstShareTotal = manifest.vaultSeq === 0 && !manifest.files.length ? [...local.keys()].filter((path) => !this.settings.baselines[path] && !this.settings.pending.some((operation) => operation.toPath === path)).length : 0;
      let firstShareCompleted = 0;
      if (firstShareTotal)
        this.showStatus("Sharing local originals \xB7 0/" + firstShareTotal + " \xB7 original files retained until acknowledged");
      for (const [path, file] of local) {
        if (protectedOriginals.has(path) && !remotePaths.has(path) && !this.settings.baselines[path]) {
          report(path, "Remote missing; retained locally");
          continue;
        }
        if (!this.settings.baselines[path] && this.settings.yjsIds[path] && !remotePaths.has(path)) {
          report(path, "Collaborative move has no confirmed file identity");
          continue;
        }
        if (remotePaths.has(path) || this.settings.baselines[path] || this.settings.pending.some((op) => op.toPath === path))
          continue;
        const bytes = file.stat.size;
        if (bytes > MAX_FILE_BYTES) {
          report(path, "Attachment exceeds preview size limit");
          continue;
        }
        const managed = this.live.isManaged(path);
        if ((managed || this.openInEditor(path)) && !await this.openOriginalMatchesDisk(path, file)) {
          report(path, "Open editor has uncommitted or unverified text; local original retained");
          continue;
        }
        try {
          await this.stageAndSend("create", file);
          if (firstShareTotal && this.settings.baselines[path]) {
            firstShareCompleted++;
            this.showStatus("Sharing local originals \xB7 " + firstShareCompleted + "/" + firstShareTotal + " confirmed by server");
          }
          if (managed && this.settings.baselines[path])
            this.live.rejoinPath(path);
        } catch (error) {
          if (!(error instanceof AttachmentStillWriting))
            throw error;
          unsettledAttachments++;
          continue;
        }
        await this.persistSettings();
      }
      for (const path of Object.keys(this.settings.baselines)) {
        if (!this.canShare(path))
          continue;
        const base = this.settings.baselines[path];
        const absence = classifySnapshotAbsence(
          path,
          base,
          baselineAtManifest[path],
          remotePaths,
          changes,
          this.settings.tombstoneProofs[path]
        );
        if (absence === "present" || absence === "post-snapshot")
          continue;
        if (absence !== "tombstone" || !this.settings.applyRemoteDeletes || this.live.isManaged(path) || this.openInEditor(path)) {
          report(path, "Remote missing; retained locally");
          continue;
        }
        const localFile = this.app.vault.getAbstractFileByPath(path);
        if (!(localFile instanceof import_obsidian.TFile) || await this.localHash(localFile) !== base.hash) {
          report(path, "Remote deleted; local changes retained");
          continue;
        }
        this.quiet.add(path);
        try {
          await this.app.vault.trash(localFile, false);
          delete this.settings.baselines[path];
          delete this.settings.yjsIds[path];
          await this.persistSettings();
        } finally {
          window.setTimeout(() => this.quiet.delete(path), 1e3);
        }
      }
      const reportedPaths = new Set(conflicts.map((issue) => issue.path));
      for (const path of this.live.blockingPaths()) {
        if (!reportedPaths.has(path)) {
          report(path, "Live editor blocked; local draft retained");
        }
      }
      this.settings.cursor = manifest.vaultSeq;
      if (typeof manifest.headProof === "string" && /^[a-f0-9]{64}$/.test(manifest.headProof)) {
        this.settings.journalProof = manifest.headProof;
      }
      const unsent = this.settings.pending.length + this.settings.pendingWrites.length;
      if (conflicts.length || unsent) {
        this.lastError = conflicts.slice(0, 4).map((issue) => issue.path + ": " + issue.reason).join("; ");
        const affectedPaths = /* @__PURE__ */ new Set([
          ...conflicts.map((issue) => issue.path),
          ...this.settings.pending.map((op) => op.path),
          ...this.settings.pendingWrites.map((op) => op.path)
        ]);
        const affected = affectedPaths.size;
        this.showStatus(affected + (affected === 1 ? " item needs review" : " items need review") + (unsent ? " \xB7 " + unsent + (unsent === 1 ? " unsent change" : " unsent changes") : ""));
        if (this.latestOperationReceipt?.scope === this.settings.scope && this.latestOperationReceipt.seq > manifest.vaultSeq) {
          this.queued = true;
        }
      } else if (unsettledAttachments) {
        this.showStatus("Waiting for " + unsettledAttachments + " attachment(s) to finish copying \xB7 local files retained");
      } else {
        if (this.latestOperationReceipt?.scope === this.settings.scope && this.latestOperationReceipt.seq > manifest.vaultSeq) {
          this.showStatus("Confirming recent server writes");
          this.queued = true;
        } else {
          const live = this.live.saveState();
          const emptyFolders = this.emptyLocalFolders().length;
          if (live.blocked) {
            this.showStatus("Files synced \xB7 " + live.blocked + " collaborative notes need review");
          } else if (live.active && !live.online) {
            this.showStatus("Files synced \xB7 live collaboration offline");
          } else if (live.reconnecting) {
            this.showStatus("Files synced \xB7 " + live.reconnecting + " collaborative notes reconnecting");
          } else if (live.awaitingServer) {
            this.showStatus("Files synced \xB7 " + live.awaitingServer + " collaborative notes await server save");
          } else if (emptyFolders) {
            this.showStatus("Files synced \xB7 " + emptyFolders + (emptyFolders === 1 ? " empty folder" : " empty folders") + (emptyFolders === 1 ? " remains local (not shared)" : " remain local (not shared)"));
          } else {
            this.showStatus("Synced \xB7 server acknowledged");
          }
        }
      }
      this.settings.syncIssues = conflicts;
      await this.persistSettings();
    } catch (error) {
      this.lastError = String(error);
      this.showStatus(this.historyHold ? journalHoldMessage(this.historyHold) : "Pending \xB7 locally retained");
      console.warn("[ignis-connector] Sync failed:", error);
    } finally {
      this.syncing = false;
      this.releaseSyncDrain?.();
      this.releaseSyncDrain = null;
      this.syncDrain = null;
      if (this.queued) {
        this.queued = false;
        this.schedule();
      }
      if (unsettledAttachments && !this.stopped) {
        window.setTimeout(() => {
          if (!this.stopped)
            this.schedule();
        }, 1500);
      }
    }
  }
  async inspectDiscovery() {
    try {
      if (!this.settings.discoveryUrl || !this.settings.serverDeviceId) {
        new import_obsidian.Notice("Configure Discovery URL and server Device ID first");
        return;
      }
      const candidates2 = await discover(
        this.settings.discoveryUrl,
        this.settings.serverDeviceId
      );
      const pinned = validServerUrl(this.settings.serverUrl);
      if (candidates2.some((x) => validServerUrl(x) === pinned)) {
        new import_obsidian.Notice("Syncthing Discovery confirms the configured HTTPS endpoint");
      } else {
        new import_obsidian.Notice("Discovery returned other addresses. Review and approve the origin manually; no token was sent.");
      }
    } catch (error) {
      new import_obsidian.Notice("Discovery failed: " + String(error));
    }
  }
};
var DisplayNameModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: "Your Ignis display name" });
    contentEl.createEl("p", {
      text: "This name is shown beside your live cursor on other devices. It does not change your Tailscale identity or device permissions."
    });
    let value = this.plugin.settings.displayName || "";
    let input;
    new import_obsidian.Setting(contentEl).setName("Display name").addText((text2) => {
      text2.setValue(value).setPlaceholder(this.plugin.getDisplayName()).onChange((next) => {
        value = next;
      });
      input = text2.inputEl;
      input.maxLength = DISPLAY_NAME_LIMIT;
      input.setAttribute("aria-label", "Your Ignis display name");
    });
    const save = async () => {
      try {
        await this.plugin.setDisplayName(value);
        new import_obsidian.Notice("Ignis name: " + this.plugin.getDisplayName());
        this.close();
      } catch {
        new import_obsidian.Notice("Could not save the display name. Try again.");
      }
    };
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.isComposing) {
        event.preventDefault();
        void save();
      }
    });
    new import_obsidian.Setting(contentEl).addButton((b) => b.setButtonText("Save name").setCta().onClick(() => void save())).addButton((b) => b.setButtonText("Cancel").onClick(() => this.close()));
  }
};
var CollaboratorsModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  onOpen() {
    const { contentEl } = this;
    contentEl.empty();
    contentEl.createEl("h3", { text: "Ignis collaborators" });
    new import_obsidian.Setting(contentEl).setName("Sync status").setDesc(this.plugin.getCurrentStatus()).addButton((b) => b.setButtonText("Review issues").onClick(() => {
      this.close();
      this.plugin.openSyncIssues();
    }));
    const reviews = this.plugin.getUndoReviews();
    if (reviews.length) {
      const ja = mobileUiLanguage() === "ja";
      new import_obsidian.Setting(contentEl).setName(ja ? "\u5143\u306B\u623B\u3059\u64CD\u4F5C\u306E\u78BA\u8A8D\u5F85\u3061\uFF1A" + reviews.length + "\u4EF6" : reviews.length + " Undo / Redo edit" + (reviews.length === 1 ? "" : "s") + " need review").setDesc(ja ? "\u4ED6\u7AEF\u672B\u306E\u5909\u66F4\u3067\u5143\u306E\u4F4D\u7F6E\u304C\u5206\u304B\u3089\u306A\u304F\u306A\u308A\u307E\u3057\u305F\u3002\u6587\u5B57\u5217\u3092\u52DD\u624B\u306B\u5FA9\u5143\u3057\u3066\u3044\u307E\u305B\u3093\u3002" : "A collaborator replaced the original edit boundary. No automatic restore was attempted.").addButton((b) => b.setButtonText(ja ? "\u5185\u5BB9\u3092\u78BA\u8A8D" : "Review edits").onClick(() => {
        this.close();
        this.plugin.openUndoReview();
      }));
    }
    new import_obsidian.Setting(contentEl).setName("Your display name").setDesc(this.plugin.getDisplayName()).addButton((b) => b.setButtonText("Change name").onClick(() => {
      this.close();
      this.plugin.openDisplayName();
    }));
    const { path, peers } = this.plugin.currentParticipants();
    contentEl.createEl("p", { text: path || "Open a Markdown note to see collaborators." });
    if (!peers.length) {
      contentEl.createEl("p", { text: "No other editors are connected to this note." });
    }
    for (const peer of peers) {
      new import_obsidian.Setting(contentEl).setName(peer.name).addButton((b) => b.setButtonText("Go to cursor").onClick(() => {
        if (path && this.plugin.jumpToParticipant(path, peer.id))
          this.close();
        else
          new import_obsidian.Notice("This collaborator has no visible cursor yet.");
      }));
    }
  }
};
var UndoReviewModal = class extends import_obsidian.Modal {
  constructor(app, plugin) {
    super(app);
    this.plugin = plugin;
  }
  onOpen() {
    this.render();
  }
  onClose() {
    this.plugin.undoReviewModalClosed(this);
  }
  refresh() {
    this.render();
  }
  render() {
    const ja = mobileUiLanguage() === "ja";
    const { contentEl } = this;
    contentEl.empty();
    this.modalEl?.classList.add("ignis-undo-review-modal");
    contentEl.createEl("h2", { text: ja ? "\u5143\u306B\u623B\u3059\u64CD\u4F5C\u306E\u78BA\u8A8D" : "Review Undo / Redo" });
    contentEl.createEl("p", { text: ja ? "\u5225\u306E\u7AEF\u672B\u304C\u5143\u306E\u7DE8\u96C6\u4F4D\u7F6E\u3092\u5909\u66F4\u3057\u307E\u3057\u305F\u3002\u52DD\u624B\u306B\u6587\u7AE0\u3092\u66F8\u304D\u63DB\u3048\u305A\u3001\u78BA\u8A8D\u3067\u304D\u308B\u3088\u3046\u306B\u6B8B\u3057\u3066\u3044\u307E\u3059\u3002" : "Another editor changed the original boundary. We have not guessed or applied the edit." });
    const reviews = this.plugin.getUndoReviews();
    if (!reviews.length) {
      contentEl.createEl("p", { text: ja ? "\u78BA\u8A8D\u5F85\u3061\u306E\u64CD\u4F5C\u306F\u3042\u308A\u307E\u305B\u3093\u3002" : "Nothing needs review." });
      return;
    }
    for (const review of reviews) {
      const group = contentEl.createDiv({ cls: "ignis-undo-review-item" });
      group.createEl("h3", { text: review.path });
      group.createEl("p", { text: (review.operation === "undo" ? "Undo" : "Redo") + " \xB7 " + (ja ? "\u5143\u306E\u7DE8\u96C6\u4F4D\u7F6E\u3092\u78BA\u8A8D\u3067\u304D\u307E\u305B\u3093" : "Original edit position no longer exists") });
      group.createEl("p", { text: ja ? "\u5143\u306B\u623B\u305B\u306A\u304B\u3063\u305F\u6587\u5B57\u5217\uFF08\u6539\u884C\u3082\u542B\u307F\u307E\u3059\uFF09" : "Text to review, including line breaks" });
      const input = group.createEl("textarea", {
        cls: "ignis-undo-review-original"
      });
      input.value = review.deleted;
      input.readOnly = true;
      input.rows = Math.min(8, Math.max(3, review.deleted.split("\n").length + 1));
      input.style.width = "100%";
      input.setAttribute("aria-label", ja ? "\u5FA9\u5143\u5019\u88DC\u306E\u5143\u306E\u6587\u5B57\u5217" : "Original text");
      const breaks = (review.deleted.match(/\n/g) || []).length;
      if (breaks)
        group.createEl("small", { text: ja ? "\u6539\u884C " + breaks + " \u500B\uFF08\u7A7A\u6B04\u306B\u898B\u3048\u3066\u3082\u6539\u884C\u304C\u3042\u308A\u307E\u3059\uFF09" : breaks + " line break(s) included" });
      const details = group.createEl("details");
      details.createEl("summary", { text: ja ? "\u64CD\u4F5C\u3092\u8A66\u307F\u305F\u6642\u70B9\u306E\u6587\u7AE0\u3092\u898B\u308B" : "Document excerpt at the time of the edit" });
      details.createEl("pre", { text: review.context });
      const feedback = group.createEl("p", { cls: "ignis-undo-review-feedback" });
      feedback.setAttribute("role", "status");
      feedback.setAttribute("aria-live", "polite");
      new import_obsidian.Setting(group).addButton((button) => button.setButtonText(ja ? "\u5143\u306E\u6587\u5B57\u5217\u3092\u30B3\u30D4\u30FC" : "Copy original text").onClick(async () => {
        try {
          await navigator.clipboard.writeText(review.deleted);
          feedback.setText(ja ? "\u30B3\u30D4\u30FC\u3057\u307E\u3057\u305F\u3002\u633F\u5165\u4F4D\u7F6E\u3092\u78BA\u8A8D\u3057\u3066\u8CBC\u308A\u4ED8\u3051\u3066\u304F\u3060\u3055\u3044\u3002" : "Copied. Choose the insertion point before pasting.");
        } catch {
          input.focus();
          input.select();
          feedback.setText(ja ? "\u6587\u5B57\u5217\u3092\u9078\u629E\u3057\u307E\u3057\u305F\u3002\u624B\u52D5\u3067\u30B3\u30D4\u30FC\u3067\u304D\u307E\u3059\u3002" : "Text selected. Copy it manually.");
        }
      })).addButton((button) => button.setButtonText(ja ? "\u78BA\u8A8D\u6E08\u307F\u306B\u3059\u308B" : "Dismiss review").onClick(() => {
        if (this.plugin.dismissUndoReview(review))
          this.render();
      }));
    }
  }
};
var MigrationModal = class extends import_obsidian.Modal {
  constructor(app, plugin, issues, lastError) {
    super(app);
    this.plugin = plugin;
    this.issues = issues;
    this.lastError = lastError;
  }
  selected = null;
  busy = false;
  feedback = "";
  itemFeedback = /* @__PURE__ */ new Map();
  confirmChoice = null;
  previewEpoch = 0;
  activeTab = "pending";
  diffMode = import_obsidian.Platform.isMobile || typeof window !== "undefined" && window.innerWidth < 960 ? "unified" : "split";
  diffShowAll = false;
  previewCache = null;
  languageOverride = (() => {
    try {
      const value = localStorage.getItem("ignis-migration-language");
      return value === "ja" || value === "en" ? value : null;
    } catch {
      return null;
    }
  })();
  refresh(issues, lastError) {
    this.issues = issues;
    this.lastError = lastError;
    this.render();
  }
  allIssues() {
    const issues = /* @__PURE__ */ new Map();
    for (const issue of [...this.issues, ...this.plugin.getMigrationIssues()]) {
      if (this.plugin.isLocalOnly(issue.path))
        continue;
      if (!issues.has(issue.path))
        issues.set(issue.path, issue);
    }
    return [...issues.values()];
  }
  button(parent, text2, action, primary = false, disabled = false) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "ignis-migration-button" + (primary ? " mod-cta" : "");
    button.textContent = text2;
    button.disabled = this.busy || disabled;
    button.addEventListener("click", action);
    parent.appendChild(button);
    return button;
  }
  async perform(work, workingMessage, successMessage) {
    if (this.busy)
      return;
    this.busy = true;
    this.feedback = workingMessage;
    this.render();
    try {
      await work();
      this.feedback = successMessage ?? migrationUiCopy(this.languageOverride || mobileUiLanguage()).verified;
    } catch (error) {
      this.feedback = error instanceof Error ? error.message : "Could not save the copies. Original versions have been retained.";
    } finally {
      this.busy = false;
      this.render();
    }
  }
  onOpen() {
    this.modalEl.classList.add("ignis-migration-modal");
    this.render();
  }
  onClose() {
    this.previewEpoch++;
    this.plugin.migrationModalClosed(this);
  }
  render() {
    const { contentEl } = this;
    const language = this.languageOverride || mobileUiLanguage();
    const t = migrationUiCopy(language);
    contentEl.empty();
    const issues = this.allIssues();
    const preservable = issues.filter((issue2) => migrationNeedsPreservation(issue2.reason));
    if (!this.selected || !issues.some((issue2) => issue2.path === this.selected)) {
      this.selected = preservable[0]?.path || issues[0]?.path || null;
    }
    const header = contentEl.createDiv({ cls: "ignis-migration-header" });
    const eyebrow = header.createDiv({ cls: "ignis-migration-eyebrow" });
    eyebrow.setText(t.eyebrow);
    const switchLanguage = this.button(header, language === "ja" ? "English" : "\u65E5\u672C\u8A9E", () => {
      this.languageOverride = language === "ja" ? "en" : "ja";
      try {
        localStorage.setItem("ignis-migration-language", this.languageOverride);
      } catch {
      }
      this.render();
    });
    switchLanguage.classList.add("ignis-migration-language");
    switchLanguage.setAttribute("aria-label", language === "ja" ? "Display migration in English" : "\u79FB\u884C\u753B\u9762\u3092\u65E5\u672C\u8A9E\u3067\u8868\u793A");
    contentEl.createEl("h2", { text: t.title });
    contentEl.createEl("p", {
      cls: "ignis-migration-intro",
      text: t.intro
    });
    const history = this.plugin.journalRecoveryInfo();
    if (history) {
      const panel = contentEl.createDiv({ cls: "ignis-migration-history-review" });
      panel.setAttr("role", "alert");
      panel.createEl("h3", { text: t.historyTitle });
      panel.createEl("p", { text: history.explanation });
      this.button(panel, t.recheckHistory, () => void this.perform(async () => {
        const result = await this.plugin.recheckJournal();
        if (!result.ok)
          throw new Error(result.message);
        this.issues = this.issues.filter((issue2) => !issue2.reason.startsWith("Server journal identity requires review"));
      }, t.recheckingHistory, t.historyRestored), true);
    }
    const progress = contentEl.createDiv({ cls: "ignis-migration-steps" });
    for (const title of t.stages) {
      const chip = document.createElement("span");
      chip.textContent = title;
      progress.appendChild(chip);
    }
    const toolbar = contentEl.createDiv({ cls: "ignis-migration-toolbar" });
    const count2 = preservable.filter((issue2) => !!this.plugin.getPreservedMigration(issue2.path)).length;
    toolbar.createEl("strong", { text: t.count(issues.length, count2) });
    this.button(
      toolbar,
      this.busy ? t.saving : t.saveAll,
      () => void this.perform(async () => {
        let failed = 0;
        for (const issue2 of preservable) {
          this.itemFeedback.set(issue2.path, t.savingItem);
          try {
            const result = await this.plugin.preserveMigration(issue2.path);
            this.itemFeedback.set(
              issue2.path,
              result.remoteCopy ? t.preservedPair : t.preservedLocal
            );
          } catch (error) {
            failed++;
            this.itemFeedback.set(
              issue2.path,
              t.needsAttention + (error instanceof Error ? error.message : String(error))
            );
            if (this.plugin.settings.pendingWrites.length)
              throw error;
          }
        }
        if (failed)
          throw new Error(t.missingCopies(failed));
      }, t.saveProgress),
      true,
      !preservable.length || !!history
    );
    const status = contentEl.createDiv({ cls: "ignis-migration-feedback" });
    status.setAttr("role", "status");
    status.setAttr("aria-live", "polite");
    status.setText(this.feedback || t.initialStatus);
    const historyEntries = this.plugin.getResolutionHistory?.() || [];
    const tabs = contentEl.createDiv({ cls: "ignis-migration-tabs" });
    const pendingTab = this.button(tabs, t.tabPending(issues.length), () => {
      this.activeTab = "pending";
      this.render();
    });
    pendingTab.classList.add("ignis-migration-tab");
    if (this.activeTab === "pending")
      pendingTab.classList.add("is-active");
    const historyTab = this.button(tabs, t.tabHistory(historyEntries.length), () => {
      this.activeTab = "history";
      this.render();
    });
    historyTab.classList.add("ignis-migration-tab");
    if (this.activeTab === "history")
      historyTab.classList.add("is-active");
    if (this.activeTab === "history") {
      if (!historyEntries.length) {
        contentEl.createEl("p", { text: t.historyEmpty });
        return;
      }
      const list = contentEl.createDiv({ cls: "ignis-migration-history-list" });
      for (const entry of historyEntries) {
        const card = list.createDiv({ cls: "ignis-migration-history-entry" });
        const head = card.createDiv({ cls: "ignis-migration-history-head" });
        head.createEl("span", {
          cls: "ignis-migration-history-badge",
          text: t.historyActionLabel(entry.action)
        });
        head.createEl("span", {
          cls: "ignis-migration-history-time",
          text: entry.resolvedAt.replace("T", " ").slice(0, 19)
        });
        const pathEl = card.createDiv({ cls: "ignis-migration-filepath", text: entry.path });
        pathEl.setAttr("role", "heading");
        pathEl.setAttr("aria-level", "3");
        const copies = [entry.sourceCopy, entry.remoteCopy].filter(Boolean);
        for (const target of copies) {
          const row = card.createDiv({ cls: "ignis-migration-path" });
          row.createEl("span", { cls: "ignis-migration-path-text", text: target });
          this.button(row, t.openCopy, () => {
            void this.app.workspace.openLinkText(target, "", false);
            this.close();
          });
        }
      }
      return;
    }
    contentEl.createEl("p", { cls: "ignis-migration-note", text: t.otherNotesSyncing });
    if (!issues.length) {
      contentEl.createEl("p", {
        text: this.lastError || t.noIssues
      });
      return;
    }
    const layout = contentEl.createDiv({ cls: "ignis-migration-layout" });
    const aside = layout.createDiv({ cls: "ignis-migration-list" });
    aside.setAttr("aria-label", t.listLabel);
    for (const issue2 of issues) {
      const entry = aside.createDiv({ cls: "ignis-migration-item" });
      if (this.selected === issue2.path)
        entry.classList.add("is-selected");
      const select = this.button(entry, migrationCardLabel(issue2.path), () => {
        this.selected = issue2.path;
        this.confirmChoice = null;
        this.render();
      });
      select.classList.add("ignis-migration-select");
      select.setAttribute("aria-pressed", String(this.selected === issue2.path));
      select.setAttribute("aria-label", issue2.path);
      select.setAttribute("title", issue2.path);
      const detail = entry.createDiv({ cls: "ignis-migration-item-note" });
      detail.setText(this.itemFeedback.get(issue2.path) || (this.plugin.getPreservedMigration(issue2.path) ? t.savedEarlier : migrationReason(issue2.reason, language)));
    }
    const main = layout.createDiv({ cls: "ignis-migration-detail" });
    const issue = issues.find((item) => item.path === this.selected);
    const fileHeading = main.createDiv({ cls: "ignis-migration-filepath", text: issue.path });
    fileHeading.setAttr("role", "heading");
    fileHeading.setAttr("aria-level", "3");
    main.createEl("p", {
      cls: "ignis-migration-reason",
      text: migrationReason(issue.reason, language)
    });
    const copy2 = this.plugin.getPreservedMigration(issue.path);
    if (copy2) {
      const saved = main.createDiv({ cls: "ignis-migration-saved" });
      saved.setAttr("role", "status");
      saved.createEl("strong", { text: t.savedHeading });
      const paths = [copy2.sourceCopy, copy2.remoteCopy].filter(Boolean);
      for (const target of paths) {
        const row = saved.createDiv({ cls: "ignis-migration-path" });
        row.createEl("span", { cls: "ignis-migration-path-text", text: target });
        this.button(row, t.openCopy, () => {
          void this.app.workspace.openLinkText(target, "", false);
          this.close();
        });
      }
    }
    const controls = main.createDiv({ cls: "ignis-migration-actions" });
    if (!history) {
      this.button(controls, language === "ja" ? "\u3053\u306E\u7AEF\u672B\u3060\u3051\u306B\u6B8B\u3059\uFF08\u4ECA\u5F8C\u540C\u671F\u3057\u306A\u3044\uFF09" : "Ignore and keep it client side (never sync)", () => void this.perform(async () => {
        const result = await this.plugin.setLocalOnlyPath(issue.path, true);
        if (!result.ok)
          throw new Error(result.message);
        this.issues = this.issues.filter((item) => item.path !== issue.path);
        this.itemFeedback.set(issue.path, result.message);
      }, language === "ja" ? "\u7AEF\u672B\u5185\u3060\u3051\u306B\u4FDD\u6301\u3059\u308B\u8A2D\u5B9A\u3092\u4FDD\u5B58\u4E2D\u2026" : "Saving local-only rule\u2026", language === "ja" ? "\u3053\u306E\u7AEF\u672B\u3060\u3051\u306B\u6B8B\u3057\u307E\u3059\u3002\u30B5\u30FC\u30D0\u30FC\u4E0A\u306E\u65E2\u5B58\u30B3\u30D4\u30FC\u306F\u524A\u9664\u3057\u307E\u305B\u3093\u3002" : "Local-only: no future transfer; any existing server copy remains."));
    }
    if (!history && migrationNeedsPreservation(issue.reason)) {
      this.button(controls, t.saveSelected, () => void this.perform(async () => {
        const record = await this.plugin.preserveMigration(issue.path);
        this.itemFeedback.set(
          issue.path,
          record.remoteCopy ? t.preservedPair : t.preservedLocal
        );
      }, t.verifying), true);
    }
    if (this.app.vault.getAbstractFileByPath(issue.path) instanceof import_obsidian.TFile) {
      this.button(controls, t.original, () => {
        void this.app.workspace.openLinkText(issue.path, "", false);
        this.close();
      });
    }
    const diffPanel = main.createDiv({ cls: "ignis-diff-panel" });
    diffPanel.setAttr("aria-label", t.comparisonLabel);
    const diffToolbar = diffPanel.createDiv({ cls: "ignis-diff-toolbar" });
    const diffLegend = diffToolbar.createDiv({ cls: "ignis-diff-legend" });
    const remoteTag = diffLegend.createEl("span", { cls: "ignis-diff-file-tag is-remote", text: t.diffRemoteHeader });
    remoteTag.setAttr("title", t.remoteLabel);
    const localTag = diffLegend.createEl("span", { cls: "ignis-diff-file-tag is-local", text: t.diffLocalHeader });
    localTag.setAttr("title", t.localLabel);
    const diffStatsEl = diffLegend.createEl("span", { cls: "ignis-diff-stats", text: "" });
    const diffControls = diffToolbar.createDiv({ cls: "ignis-diff-controls" });
    const unifiedBtn = this.button(diffControls, t.diffUnified, () => {
      if (this.diffMode === "unified")
        return;
      this.diffMode = "unified";
      this.render();
    }, this.diffMode === "unified");
    unifiedBtn.classList.add("ignis-diff-toggle");
    unifiedBtn.setAttribute("aria-pressed", String(this.diffMode === "unified"));
    const splitBtn = this.button(diffControls, t.diffSplit, () => {
      if (this.diffMode === "split")
        return;
      this.diffMode = "split";
      this.render();
    }, this.diffMode === "split");
    splitBtn.classList.add("ignis-diff-toggle");
    splitBtn.setAttribute("aria-pressed", String(this.diffMode === "split"));
    const contextBtn = this.button(
      diffControls,
      this.diffShowAll ? t.diffFullFile : t.diffChangesOnly,
      () => {
        this.diffShowAll = !this.diffShowAll;
        this.render();
      }
    );
    contextBtn.classList.add("ignis-diff-toggle");
    contextBtn.setAttribute("aria-pressed", String(this.diffShowAll));
    const diffBody = diffPanel.createDiv({ cls: "ignis-diff-body" });
    const appendSpans = (container, text2, spans) => {
      if (!spans || !spans.length) {
        container.setText(text2 || " ");
        return;
      }
      for (const span of spans) {
        if (span.kind === "equal") {
          container.appendChild(document.createTextNode(span.text));
        } else {
          const mark = document.createElement("mark");
          mark.className = span.kind === "del" ? "ignis-diff-inline-del" : "ignis-diff-inline-add";
          mark.textContent = span.text;
          container.appendChild(mark);
        }
      }
    };
    const renderDiffContent = (local, remote) => {
      diffBody.empty();
      if (local === null && remote === null) {
        diffStatsEl.setText("");
        diffBody.createEl("div", { cls: "ignis-diff-empty", text: t.localUnavailable });
        return;
      }
      if (remote === null || local === null) {
        diffStatsEl.setText("");
        const fallback = diffBody.createDiv({ cls: "ignis-migration-comparison" });
        const preview = (value, empty) => value === null ? empty : value.length > 2200 ? value.slice(0, 2200) + "\n" + t.previewTruncated : value;
        const localBox = fallback.createDiv({ cls: "ignis-migration-version" });
        localBox.createEl("h4", { text: t.localLabel });
        localBox.createEl("pre", { text: preview(local, t.localUnavailable) });
        const remoteBox = fallback.createDiv({ cls: "ignis-migration-version" });
        remoteBox.createEl("h4", { text: t.remoteLabel });
        remoteBox.createEl("pre", { text: preview(remote, t.serverUnavailable) });
        return;
      }
      const diff3 = computeConflictDiff(remote, local, 3);
      const statParts = [`+${diff3.stats.additions}`, `-${diff3.stats.deletions}`];
      if (diff3.stats.hunks > 0)
        statParts.push(t.diffHunkCount(diff3.stats.hunks));
      diffStatsEl.setText(statParts.join(" \xB7 "));
      if (diff3.stats.truncated) {
        diffBody.createEl("div", { cls: "ignis-diff-notice", text: t.diffTruncated });
      }
      if (diff3.stats.identical) {
        diffBody.createEl("div", { cls: "ignis-diff-empty", text: t.diffIdentical });
        return;
      }
      if (this.diffMode === "unified") {
        const table = diffBody.createEl("table", { cls: "ignis-diff-table is-unified" });
        const tbody = table.createEl("tbody");
        const addUnifiedRow = (op) => {
          const tr = tbody.createEl("tr", { cls: "ignis-diff-row is-" + op.kind });
          tr.createEl("td", { cls: "ignis-diff-ln", text: op.oldLine !== null ? String(op.oldLine) : "" });
          tr.createEl("td", { cls: "ignis-diff-ln", text: op.newLine !== null ? String(op.newLine) : "" });
          tr.createEl("td", {
            cls: "ignis-diff-sign",
            text: op.kind === "add" ? "+" : op.kind === "del" ? "-" : " "
          });
          const codeTd = tr.createEl("td", { cls: "ignis-diff-code" });
          appendSpans(codeTd, op.text, op.inline);
        };
        if (this.diffShowAll) {
          for (const op of diff3.ops)
            addUnifiedRow(op);
        } else {
          for (const hunk of diff3.hunks) {
            if (hunk.hiddenBefore > 0) {
              const fold = tbody.createEl("tr", { cls: "ignis-diff-fold" });
              const td = fold.createEl("td", { text: t.diffHiddenLines(hunk.hiddenBefore) });
              td.colSpan = 4;
            }
            const hRow = tbody.createEl("tr", { cls: "ignis-diff-hunk" });
            const hTd = hRow.createEl("td", { text: hunk.header });
            hTd.colSpan = 4;
            for (const op of hunk.lines)
              addUnifiedRow(op);
          }
        }
      } else {
        const table = diffBody.createEl("table", { cls: "ignis-diff-table is-split" });
        const tbody = table.createEl("tbody");
        const addSplitSide = (tr, op, isLeft) => {
          if (!op) {
            tr.createEl("td", { cls: "ignis-diff-ln is-empty", text: "" });
            tr.createEl("td", { cls: "ignis-diff-code is-empty", text: "" });
            return;
          }
          const sideCls = op.kind === "equal" ? "is-equal" : op.kind === "del" ? "is-del" : "is-add";
          tr.createEl("td", {
            cls: "ignis-diff-ln " + sideCls,
            text: isLeft ? op.oldLine !== null ? String(op.oldLine) : "" : op.newLine !== null ? String(op.newLine) : ""
          });
          const codeTd = tr.createEl("td", { cls: "ignis-diff-code " + sideCls });
          appendSpans(codeTd, op.text, op.inline);
        };
        if (this.diffShowAll) {
          for (const row of buildSplitRows(diff3.ops)) {
            const tr = tbody.createEl("tr", { cls: "ignis-diff-row" });
            addSplitSide(tr, row.left, true);
            addSplitSide(tr, row.right, false);
          }
        } else {
          for (const hunk of diff3.hunks) {
            if (hunk.hiddenBefore > 0) {
              const fold = tbody.createEl("tr", { cls: "ignis-diff-fold" });
              const td = fold.createEl("td", { text: t.diffHiddenLines(hunk.hiddenBefore) });
              td.colSpan = 4;
            }
            const hRow = tbody.createEl("tr", { cls: "ignis-diff-hunk" });
            const hTd = hRow.createEl("td", { text: hunk.header });
            hTd.colSpan = 4;
            for (const row of buildSplitRows(hunk.lines)) {
              const tr = tbody.createEl("tr", { cls: "ignis-diff-row" });
              addSplitSide(tr, row.left, true);
              addSplitSide(tr, row.right, false);
            }
          }
        }
      }
    };
    const cached = this.previewCache?.path === issue.path ? this.previewCache : null;
    if (cached) {
      renderDiffContent(cached.local, cached.remote);
    } else {
      diffBody.createEl("div", { cls: "ignis-diff-empty", text: t.loading });
      const epoch = ++this.previewEpoch;
      void this.plugin.previewMigration(issue.path).then((data) => {
        if (epoch !== this.previewEpoch)
          return;
        this.previewCache = { path: issue.path, local: data.local, remote: data.remote };
        renderDiffContent(data.local, data.remote);
      }).catch((error) => {
        if (epoch !== this.previewEpoch)
          return;
        diffBody.empty();
        diffBody.createEl("div", {
          cls: "ignis-diff-empty",
          text: error instanceof Error ? error.message : t.previewFailure
        });
      });
    }
    if (copy2?.remoteCopy) {
      const resolve = main.createDiv({ cls: "ignis-migration-finish" });
      resolve.createEl("strong", { text: t.chooseCanonicalHeading });
      resolve.createEl("p", { text: t.finishNoteBoth });
      const activeConfirm = this.confirmChoice?.path === issue.path ? this.confirmChoice.target : null;
      if (activeConfirm === "local") {
        this.button(resolve, t.confirmLocal, () => void this.perform(async () => {
          await this.plugin.finishMigrationKeepLocal(issue.path);
          this.issues = this.issues.filter((item) => item.path !== issue.path);
          this.selected = null;
          this.confirmChoice = null;
          this.previewCache = null;
          this.itemFeedback.set(issue.path, t.finishedLocal);
        }, t.finishLocalProgress, t.finishedLocal), true);
        this.button(resolve, t.back, () => {
          this.confirmChoice = null;
          this.render();
        });
      } else if (activeConfirm === "server") {
        this.button(resolve, t.confirmServer, () => void this.perform(async () => {
          await this.plugin.finishMigration(issue.path);
          this.issues = this.issues.filter((item) => item.path !== issue.path);
          this.selected = null;
          this.confirmChoice = null;
          this.previewCache = null;
          this.itemFeedback.set(issue.path, t.finished);
        }, t.finishProgress, t.finished), true);
        this.button(resolve, t.back, () => {
          this.confirmChoice = null;
          this.render();
        });
      } else if (activeConfirm === "both") {
        this.button(resolve, t.confirmKeepBoth, () => void this.perform(async () => {
          await this.plugin.resolveKeepBoth(issue.path);
          this.issues = this.issues.filter((item) => item.path !== issue.path);
          this.selected = null;
          this.confirmChoice = null;
          this.previewCache = null;
          this.itemFeedback.set(issue.path, t.finishedKeepBoth);
        }, t.finishKeepBothProgress, t.finishedKeepBoth), true);
        this.button(resolve, t.back, () => {
          this.confirmChoice = null;
          this.render();
        });
      } else {
        this.button(resolve, t.finishLocal, () => {
          this.confirmChoice = { path: issue.path, target: "local" };
          this.render();
        }, true);
        this.button(resolve, t.finishServer, () => {
          this.confirmChoice = { path: issue.path, target: "server" };
          this.render();
        });
        this.button(resolve, t.finishKeepBoth, () => {
          this.confirmChoice = { path: issue.path, target: "both" };
          this.render();
        });
      }
    }
  }
};
var ConnectorSettings = class extends import_obsidian.PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }
  sharingEvents = [];
  sharingTimer = null;
  unsubscribeSyncStatus = null;
  viewEpoch = 0;
  stopSharingUpdates() {
    this.viewEpoch++;
    this.unsubscribeSyncStatus?.();
    this.unsubscribeSyncStatus = null;
    if (this.sharingTimer !== null)
      window.clearTimeout(this.sharingTimer);
    this.sharingTimer = null;
    for (const ref of this.sharingEvents)
      this.app?.vault?.offref?.(ref);
    this.sharingEvents = [];
  }
  hide() {
    this.stopSharingUpdates();
    super.hide?.();
  }
  display() {
    this.stopSharingUpdates();
    const epoch = this.viewEpoch;
    const { containerEl } = this;
    containerEl.empty();
    new import_obsidian.Setting(containerEl).setName("Your display name").setDesc(this.plugin.getDisplayName() + " \xB7 Visible beside your cursor on other devices").addButton((b) => b.setButtonText("Change name").onClick(() => this.plugin.openDisplayName()));
    containerEl.createEl("h3", { text: "Collaborator cursor appearance" });
    const cursorSettings = containerEl.createDiv({
      cls: "ignis-cursor-appearance-settings"
    });
    cursorSettings.createEl("p", {
      text: "A visual preference for this device only. Other editors still see your own cursor in their chosen style.",
      cls: "setting-item-description"
    });
    const cursorPreview = cursorSettings.createDiv({
      cls: "ignis-cursor-appearance-preview"
    });
    cursorPreview.setAttribute("role", "img");
    const previewCaret = cursorPreview.createDiv({
      cls: "ignis-cursor-appearance-preview-caret"
    });
    const previewName = cursorPreview.createEl("span", {
      text: "Example collaborator",
      cls: "ignis-cursor-appearance-preview-name"
    });
    const cursorFeedback = cursorSettings.createDiv();
    cursorFeedback.setAttribute("role", "status");
    cursorFeedback.setAttribute("aria-live", "polite");
    const refreshCursorPreview = () => {
      const calm = this.plugin.settings.calmCursors;
      const paint = cursorPaintStyle("#59baf2", {
        calm,
        width: this.plugin.settings.calmCursorWidth
      }, document.body?.classList.contains("theme-dark") === true);
      cursorPreview.setAttribute("aria-label", calm ? "Calm collaborator cursor preview, width " + paint.width + " pixels" : "Standard collaborator cursor preview, width 2 pixels");
      previewCaret.style.width = paint.width + "px";
      previewCaret.style.backgroundColor = paint.color;
      previewName.style.backgroundColor = paint.color;
      previewName.style.color = cursorLabelTextColor(paint.color);
      previewName.style.fontSize = paint.labelFontSize;
      previewName.style.fontWeight = paint.labelFontWeight;
      previewName.style.padding = paint.labelPadding;
    };
    refreshCursorPreview();
    new import_obsidian.Setting(cursorSettings).setName("Calm cursor").setDesc("Use desaturated slate/dark-toned collaborator cursors, quieter selection highlights and smaller name tags.").addToggle((toggle) => toggle.setValue(this.plugin.settings.calmCursors).onChange(async (enabled) => {
      const result = await this.plugin.setCalmCursorAppearance(
        enabled,
        this.plugin.settings.calmCursorWidth
      );
      if (!result.ok)
        toggle.setValue(!enabled);
      cursorFeedback.setText(result.message);
      refreshCursorPreview();
    }));
    new import_obsidian.Setting(cursorSettings).setName("Calm cursor thickness").setDesc("Caret width when Calm cursor is enabled: 1 (thin), 2 or 3 pixels. The standard cursor remains 2 pixels.").addSlider((slider) => slider.setLimits(1, 3, 1).setValue(this.plugin.settings.calmCursorWidth).setDynamicTooltip().onChange(async (value) => {
      const result = await this.plugin.setCalmCursorAppearance(
        this.plugin.settings.calmCursors,
        value
      );
      if (!result.ok)
        slider.setValue(this.plugin.settings.calmCursorWidth);
      cursorFeedback.setText(result.message);
      refreshCursorPreview();
    }));
    containerEl.createEl("h3", { text: "Connect to Ignis" });
    containerEl.createEl("p", {
      text: "Paste one connection link. If Tailscale is connected, no token or Vault ID entry is needed."
    });
    const incoming = this.plugin.takeIncomingLink();
    const draft = {
      serverUrl: incoming || (this.plugin.settings.serverUrl && this.plugin.settings.vaultId ? this.plugin.settings.serverUrl + "/join/" + encodeURIComponent(this.plugin.settings.vaultId) : this.plugin.settings.serverUrl),
      vaultId: this.plugin.settings.vaultId,
      token: ""
    };
    if (incoming) {
      try {
        draft.vaultId = parseJoinLink(incoming).vaultId;
      } catch {
      }
    }
    const state = this.plugin.connectionSummary();
    let recheckButton;
    const feedback = containerEl.createDiv({ cls: "ignis-connection-feedback" });
    feedback.setAttr("role", "status");
    feedback.setAttr("aria-live", "polite");
    feedback.setText(connectionRecoveryLabel(state, this.plugin.settings));
    const journalIssue = this.plugin.journalRecoveryInfo();
    const historyFeedback = containerEl.createDiv({ cls: "ignis-journal-feedback" });
    historyFeedback.setAttr("role", "status");
    historyFeedback.setAttr("aria-live", "polite");
    const historySetting = new import_obsidian.Setting(containerEl).setName(journalIssue ? "Server history needs review" : "Server sync history").setDesc(journalIssue?.explanation || (this.plugin.settings.journalLineage ? "This Vault's journal identity is pinned on this device. A replacement server will not silently receive the old edits." : "The server's journal will be verified before any local drafts are shared."));
    historySetting.addButton((button) => button.setButtonText("Recheck and resume").setDisabled(!state.ready).onClick(async () => {
      button.setDisabled(true).setButtonText("Checking history\u2026");
      try {
        const result = await this.plugin.recheckJournal();
        historyFeedback.setText(result.message);
      } finally {
        button.setDisabled(false).setButtonText("Recheck and resume");
      }
    }));
    const sharingMode = new import_obsidian.Setting(containerEl).setName("Files allowed by server");
    const renderMode = () => {
      const bypass = this.plugin.getServerMediaBypassExtensions();
      sharingMode.setDesc(
        (this.plugin.settings.contentScope === "markdown-only" ? "Markdown (.md)" + (bypass.length ? " + authorized bypass types: " + bypass.join(", ") : " only; attachments stay local") : "Markdown and attachments") + ". IGNIS Sync uses a 4 MiB per-file limit, independent of Syncthing."
      );
    };
    renderMode();
    const sharingFeedback = containerEl.createDiv({ cls: "ignis-sharing-feedback" });
    sharingFeedback.setAttr("role", "status");
    sharingFeedback.setAttr("aria-live", "polite");
    const sharingSummaryEl = containerEl.createDiv({ cls: "ignis-sharing-summary" });
    sharingSummaryEl.setAttr("aria-live", "polite");
    const renderSharing = () => {
      const summary = this.plugin.getSharingDetails();
      sharingSummaryEl.setText(
        summary.sharedFiles + " file(s) eligible \xB7 " + summary.localOnlyFiles + " file(s) kept on this device (" + formatLocalBytes(summary.localOnlyBytes) + ") \xB7 " + summary.pendingOperations + " unsent operation(s)." + (summary.explicitLocalOnlyRules ? " " + summary.explicitLocalOnlyRules + " exact path(s) excluded from this device's Sync." : "") + (summary.blockedQueued ? " " + summary.blockedQueued + " queued operation(s) need review before syncing." : "") + (summary.oversizedFiles ? " " + summary.oversizedFiles + " file(s) exceed the 4 MiB transfer limit." : "") + (summary.emptyFolders ? " " + summary.emptyFolders + " empty folder(s) are not synchronized and stay on this device." : "")
      );
    };
    renderSharing();
    if (this.app?.vault) {
      const scheduleSharing = () => {
        if (epoch !== this.viewEpoch || this.sharingTimer !== null)
          return;
        this.sharingTimer = window.setTimeout(() => {
          this.sharingTimer = null;
          if (epoch === this.viewEpoch)
            renderSharing();
        }, 100);
      };
      this.sharingEvents.push(
        this.app.vault.on("create", scheduleSharing),
        this.app.vault.on("delete", scheduleSharing),
        this.app.vault.on("rename", scheduleSharing),
        this.app.vault.on("modify", scheduleSharing)
      );
    }
    new import_obsidian.Setting(containerEl).setName("Keep attachments on this device").setDesc("Share only Markdown, plus any individual bypass types you select below. Existing local files are not deleted.").addToggle((toggle) => toggle.setValue(this.plugin.settings.deviceContentScope === "markdown-only").onChange(async (enabled) => {
      const outcome = await this.plugin.setDeviceContentScope(
        enabled ? "markdown-only" : "follow-server"
      );
      if (!outcome.ok)
        toggle.setValue(!enabled);
      sharingFeedback.setText(outcome.message);
      renderSharing();
    }));
    const bypassDetails = containerEl.createEl("details", {
      cls: "ignis-media-bypass-details"
    });
    bypassDetails.createEl("summary", { text: "PDFs and media Bypass" });
    bypassDetails.createEl("p", {
      text: "When Keep attachments is enabled, choose the document/media types that IGNIS Sync may still transfer. Syncthing's running or stopped state does not change this rule. Each file must be at most 4 MiB. The Mac server must also authorize these types.",
      cls: "setting-item-description"
    });
    const bypassFeedback = bypassDetails.createDiv({
      cls: "ignis-media-bypass-feedback"
    });
    bypassFeedback.setAttr("role", "status");
    bypassFeedback.setAttr("aria-live", "polite");
    const pretty = (extension) => ({
      pdf: "PDF document",
      docx: "Word document",
      xlsx: "Excel workbook",
      pptx: "PowerPoint presentation"
    })[extension] || "." + extension + " media";
    for (const extension of import_media_bypass2.MEDIA_BYPASS_TYPES) {
      new import_obsidian.Setting(bypassDetails).setName(pretty(extension) + " (." + extension + ")").addToggle((toggle) => toggle.setValue(this.plugin.getDeviceMediaBypassExtensions().includes(extension)).onChange(async (selected) => {
        const current = this.plugin.getDeviceMediaBypassExtensions();
        const proposed = selected ? [...current, extension] : current.filter((item) => item !== extension);
        const result = await this.plugin.setDeviceMediaBypassExtensions(proposed);
        if (!result.ok)
          toggle.setValue(!selected);
        bypassFeedback.setText(result.message);
        renderSharing();
      }));
    }
    new import_obsidian.Setting(containerEl).setName("Check sharing rules").setDesc("Read the server's current scope without restarting live editing. No file content is uploaded.").addButton((button) => {
      recheckButton = button;
      button.setButtonText("Recheck").setDisabled(!state.ready).onClick(async () => {
        button.setDisabled(true).setButtonText("Checking\u2026");
        try {
          const outcome = await this.plugin.recheckSharingScope();
          sharingFeedback.setText(outcome.message);
          renderMode();
          renderSharing();
        } finally {
          button.setDisabled(false).setButtonText("Recheck");
        }
      });
    });
    const localOnlyDetails = containerEl.createEl("details", {
      cls: "ignis-local-only-paths"
    });
    localOnlyDetails.createEl("summary", { text: "Local-only paths (never sync)" });
    localOnlyDetails.createEl("p", {
      text: "Exact Vault-relative paths excluded from uploads, downloads and live collaboration on this device. Local files are never deleted. Existing server copies remain until separately reviewed.",
      cls: "setting-item-description"
    });
    const localOnlyFeedback = localOnlyDetails.createDiv();
    localOnlyFeedback.setAttr("role", "status");
    localOnlyFeedback.setAttr("aria-live", "polite");
    const rules = localOnlyDetails.createDiv();
    const renderRules = () => {
      rules.empty();
      const paths = this.plugin.getLocalOnlyPaths();
      if (!paths.length)
        rules.createEl("p", { text: "No excluded paths." });
      for (const path of paths) {
        new import_obsidian.Setting(rules).setName(path).addButton((button) => button.setButtonText("Allow sync again").onClick(async () => {
          button.setDisabled(true);
          const result = await this.plugin.setLocalOnlyPath(path, false);
          localOnlyFeedback.setText(result.message);
          renderRules();
          renderSharing();
        }));
      }
    };
    renderRules();
    let exclusionInput = "";
    new import_obsidian.Setting(localOnlyDetails).setName("Exclude another path").setDesc("Enter the exact relative path, for example univ/Kenpou/.md").addText((text2) => text2.setPlaceholder("folder/note.md").onChange((value) => {
      exclusionInput = value;
    })).addButton((button) => button.setButtonText("Keep local only").onClick(async () => {
      const result = await this.plugin.setLocalOnlyPath(exclusionInput.trim(), true);
      localOnlyFeedback.setText(result.message);
      if (result.ok) {
        exclusionInput = "";
        renderRules();
        renderSharing();
      }
    }));
    new import_obsidian.Setting(containerEl).setName("Review unsent changes").setDesc("Inspect pending paths and sync conflicts. Nothing is discarded or uploaded by opening this view.").addButton((button) => button.setButtonText("Review").onClick(() => this.plugin.openSyncIssues()));
    const availableVaults = containerEl.createDiv({ cls: "ignis-vault-picker" });
    availableVaults.setAttr("aria-live", "polite");
    let serverInput;
    let vaultInput;
    let tokenInput;
    let syncButton;
    new import_obsidian.Setting(containerEl).setName("Connection link").setDesc("A complete HTTPS /join/VaultID link, or just your Tailnet server URL.").addText((t) => {
      t.setPlaceholder("https://your-mac.example.ts.net:8451/join/IOSLab").setValue(draft.serverUrl).onChange((value) => {
        draft.serverUrl = value;
        try {
          const parsed = parseJoinLink(value);
          if (parsed.vaultId) {
            draft.vaultId = parsed.vaultId;
            vaultInput.value = parsed.vaultId;
          }
        } catch {
        }
      });
      t.inputEl.type = "url";
      serverInput = t.inputEl;
    });
    const advancedConnection = containerEl.createEl("details");
    advancedConnection.createEl("summary", { text: "Advanced: Vault ID or device-token connection" });
    new import_obsidian.Setting(advancedConnection).setName("Vault ID (optional)").setDesc("Needed only when your server doesn't support automatic Vault discovery.").addText((t) => {
      t.setPlaceholder("IOSLab").setValue(draft.vaultId).onChange((value) => {
        draft.vaultId = value;
      });
      vaultInput = t.inputEl;
    });
    new import_obsidian.Setting(advancedConnection).setName("Device token (optional)").setDesc("Fallback for a server without Tailscale identity authentication.").addText((t) => {
      t.setPlaceholder("ignis_dev_\u2026").onChange((value) => {
        draft.token = value;
      });
      t.inputEl.type = "password";
      t.inputEl.autocomplete = "off";
      tokenInput = t.inputEl;
    });
    containerEl.createEl("p", {
      text: "Nothing is transmitted until you tap Connect. A Tailscale login can grant access to your Vault without a device token.",
      cls: "setting-item-description"
    });
    new import_obsidian.Setting(containerEl).setName("Verify connection").setDesc("Checks your link and permissions, then remembers only the verified connection.").addButton((button) => button.setButtonText("Connect and verify").setCta().onClick(async () => {
      serverInput.disabled = true;
      vaultInput.disabled = true;
      tokenInput.disabled = true;
      button.setDisabled(true).setButtonText("Checking connection\u2026");
      feedback.setText("Checking your Tailscale identity and Vault access\u2026");
      try {
        const result = await this.plugin.connectToServer({ ...draft });
        feedback.setText(result.message);
        availableVaults.empty();
        if (result.availableVaults?.length) {
          availableVaults.createEl("p", {
            text: "Your Tailscale account can access these Vaults:"
          });
          const picker = availableVaults.createEl("select");
          picker.setAttr("aria-label", "Choose an Ignis Vault");
          for (const name of result.availableVaults) {
            const option = picker.createEl("option", { text: name });
            option.setAttr("value", name);
          }
          picker.value = result.availableVaults[0];
          draft.vaultId = picker.value;
          vaultInput.value = picker.value;
          picker.addEventListener("change", () => {
            draft.vaultId = picker.value;
            vaultInput.value = picker.value;
          });
        }
        if (result.ok) {
          draft.token = "";
          tokenInput.value = "";
          button.setButtonText("Connection verified");
          syncButton?.setDisabled(false);
          recheckButton?.setDisabled(false);
          renderMode();
          renderSharing();
        } else {
          button.setButtonText("Retry connection");
        }
      } catch {
        feedback.setText("Could not save this connection. Your fields are unchanged; try again.");
        button.setButtonText("Retry connection");
      } finally {
        serverInput.disabled = false;
        vaultInput.disabled = false;
        tokenInput.disabled = false;
        button.setDisabled(false);
      }
    }));
    new import_obsidian.Setting(containerEl).setName("Sync now").setDesc("Available after the server confirms this device. Conflicting local content is retained.").addButton((b) => {
      syncButton = b;
      b.setButtonText("Sync").setDisabled(!state.ready).onClick(() => void this.plugin.syncNow());
    });
    const liveStatus = containerEl.createDiv({ cls: "ignis-sync-live-status" });
    liveStatus.setAttr("role", "status");
    liveStatus.setAttr("aria-live", "polite");
    const renderLiveStatus = (value) => liveStatus.setText("Current sync: " + value);
    renderLiveStatus(this.plugin.getCurrentStatus());
    this.unsubscribeSyncStatus = this.plugin.onSyncStatus((value) => {
      if (epoch === this.viewEpoch)
        renderLiveStatus(value);
    });
    if (state.ready && this.plugin.settings.serverUrl && state.vaultId) {
      const link = this.plugin.settings.serverUrl + "/join/" + encodeURIComponent(state.vaultId);
      new import_obsidian.Setting(containerEl).setName("Connection link").setDesc("Share the link, not a device token. The recipient still needs Vault access.").addButton((b) => b.setButtonText("Copy link").onClick(async () => {
        try {
          await navigator.clipboard.writeText(link);
          feedback.setText("Connection link copied. It contains no credentials.");
        } catch {
          feedback.setText("Copy the link manually: " + link);
        }
      }));
    }
    new import_obsidian.Setting(containerEl).setName("Move verified remote deletions to local trash").setDesc("Off by default. Only a server tombstone for the same file ID and unchanged local content can move a file into Obsidian's recoverable .trash.").addToggle((toggle) => toggle.setValue(this.plugin.settings.applyRemoteDeletes).onChange(async (value) => {
      this.plugin.settings.applyRemoteDeletes = value;
      await this.plugin.saveSettings();
    }));
    const advanced = containerEl.createEl("details");
    advanced.createEl("summary", { text: "Advanced: Syncthing Discovery" });
    advanced.createEl("p", {
      text: "Optional address lookup. Discovery never overrides the verified HTTPS server."
    });
    new import_obsidian.Setting(advanced).setName("Discovery URL").setDesc("Optional private stdiscosrv /v2/ HTTPS endpoint").addText((t) => t.setValue(this.plugin.settings.discoveryUrl).onChange(async (value) => {
      this.plugin.settings.discoveryUrl = value.trim();
      await this.plugin.saveSettings();
    }));
    new import_obsidian.Setting(advanced).setName("Syncthing Device ID").addText((t) => t.setValue(this.plugin.settings.serverDeviceId).onChange(async (value) => {
      this.plugin.settings.serverDeviceId = value.trim();
      await this.plugin.saveSettings();
    }));
  }
};
