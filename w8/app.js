import { i as react, t as dom } from '../assets/framework-DjPHiq1u.js';
import { copy } from './copy.js';
import { stages, select, evidence, leaders, budgetAt, loadBudget, spend } from './model.js';
import { reply } from './chat.js';

// This Pages bundle exposes Fragment on React, not on the JSX helpers.
import {r as jsxRuntime} from "../assets/framework-DjPHiq1u.js";
const {jsx:_jsx,jsxs:_jsxs}=jsxRuntime();
const _Fragment=react().Fragment;
const {
  useState,
  useRef,
  useEffect,
  Fragment
} = react();
const num = i => String(i + 1).padStart(2, '0');
const blank = () => ({
  answers: Array(6).fill(-1),
  notes: Array(7).fill(''),
  post: Array(5).fill(''),
  ratings: Array(4).fill(''),
  comment: '',
  chat: []
});
const replace = (list, i, value) => list.map((item, k) => k === i ? value : item);
function saveText(name, body) {
  const url = URL.createObjectURL(new Blob([body], {
    type: 'text/plain;charset=utf-8'
  }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function Research({
  s,
  go
}) {
  const rows = [[s('Media exposure', '媒体接触'), s('An unboxing clip opens the experience. What made you pause?', '用开箱情境开场，回想是什么让你停下来。'), 0], [s('Emotional value', '情绪价值'), s('A change of scene separates the appeal of the mood from the toy.', '更换情境，分辨喜欢的是氛围还是玩偶。'), 1], [s('Identity & status', '身份与地位'), s('A bag charm and a suggested profile invite you to question how a product represents you.', '通过包挂与收藏画像，思考物品如何代表自己。'), 3], [s('Social proof & belonging', '社会认同与归属感'), s('A simulated feed asks whether friends’ posts change your interest.', '模拟朋友晒图，观察自己的兴趣有没有变化。'), 4], [s('Scarcity & FOMO', '稀缺感与错失恐惧'), s('A changing caption tests whether urgency and liking move together.', '改变文案，比较紧迫感与喜欢的程度。'), 5], [s('Purchase reflection', '消费反思'), s('Revisit your first answer and compare expectations with experience if you own one.', '回看最初的回答，已购买者可以比较预期和实际感受。'), 6]];
  return _jsxs("section", {
    className: "research",
    id: "case-study",
    children: [_jsxs("span", {
      className: "case-eyebrow",
      children: ["IRP HL \xB7 ", s('Research behind W8', 'W8 背后的研究')]
    }), _jsx("h2", {
      children: s('How does a toy become a sign of belonging?', '一个玩偶如何成为归属感的象征？')
    }), _jsxs("div", {
      className: "case-intro",
      children: [_jsxs("article", {
        className: "case-card problem-card",
        children: [_jsx("span", {
          children: "01"
        }), _jsx("h2", {
          children: s('The question', '研究问题')
        }), _jsx("p", {
          children: s('Why do people buy Labubu? My project explores how social media in contemporary China connects a collectible with identity, community and the idea of “new luxury”.', '人们为什么购买 Labubu？我的研究探讨当代中国的社交媒体如何将收藏品与身份、归属感和“新奢侈”联系起来。')
        })]
      }), _jsxs("article", {
        className: "case-card",
        children: [_jsx("span", {
          children: "02"
        }), _jsx("h2", {
          children: s('The evidence', '研究方法')
        }), _jsxs("p", {
          children: [_jsx("b", {
            children: "114"
          }), " ", s('survey responses', '份问卷回答'), _jsx("br", {}), _jsx("b", {
            children: "2"
          }), " ", s('qualitative interviews', '次定性访谈')]
        }), _jsx("p", {
          children: s('These counts describe the research sample. W8 has its own separate feedback form.', '以上为原研究的样本数量。W8 的体验反馈单独收集。')
        })]
      }), _jsxs("article", {
        className: "case-card insight-card",
        children: [_jsx("span", {
          children: "03"
        }), _jsx("h2", {
          children: s('From research to design', '从研究到设计')
        }), _jsx("p", {
          children: s('Seeing a character online, wearing it in public and discussing it with friends can overlap. W8 invites you to examine each moment separately. The study cannot establish what caused any individual purchase.', '刷到一个角色、将它挂在包上、和朋友讨论，这些经历可能交织在一起。W8 把它们分开，让你逐一回想。研究无法确定某个人购买的原因。')
        })]
      })]
    }), _jsx("h3", {
      children: s('Explore a research theme', '选择一个研究主题进入体验')
    }), rows.map(([theme, why, i]) => _jsxs("button", {
      className: "map-row",
      onClick: () => go(i),
      children: [_jsx("b", {
        children: theme
      }), _jsx("span", {
        children: why
      }), _jsxs("strong", {
        children: [num(i), " \u2197"]
      })]
    }, i))]
  });
}
function Chat({
  s,
  lang,
  chat,
  change,
  step
}) {
  const [text, setText] = useState('');
  const [budget, setBudget] = useState(loadBudget);
  const [now, tick] = useState(Date.now);
  const log = useRef(null);
  const state = budgetAt(budget, now);
  const seconds = Math.ceil((state.until - now) / 1000);
  const blocked = state.count >= 20 || state.until > 0;
  useEffect(() => {
    if (!blocked) return;
    const id = setInterval(() => tick(Date.now()), state.until ? 1000 : 15000);
    return () => clearInterval(id);
  }, [blocked, state.until]);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [chat, lang]);
  function send(event) {
    event.preventDefault();
    if (!text.trim() || blocked) return;
    const next = spend(budget);
    if (!next) return;
    setBudget(next);
    tick(Date.now());
    change('chat', [...chat, {
      text: text.trim(),
      step
    }]);
    setText('');
  }
  return _jsxs("details", {
    className: "chat-help",
    id: "guide",
    children: [_jsxs("summary", {
      children: [s('Chat with W8', '和 W8 聊聊'), " ", _jsx("small", {
        children: s('Optional · local guide', '可选 · 本地问答')
      })]
    }), _jsx("p", {
      children: s('Ask about the scene or Labubu. Replies use rules and reference cards. Chat stays on this page and never changes the counts.', '可以聊聊当前情境或 Labubu。回答来自规则与资料卡。对话仅留在当前页面，不参与计数。')
    }), _jsx("div", {
      ref: log,
      className: "log",
      role: "log",
      children: chat.map(({
        text,
        step
      }, i) => _jsxs("div", {
        children: [_jsxs("p", {
          className: "mine",
          children: [_jsxs("b", {
            children: [s('You', '你'), " \xB7 ", num(step)]
          }), " ", text]
        }), _jsxs("p", {
          children: [_jsx("b", {
            children: "W8"
          }), " ", reply(text, lang, chat[i - 1]?.text)]
        })]
      }, i))
    }), _jsxs("form", {
      onSubmit: send,
      children: [_jsx("input", {
        "aria-label": s('Chat message', '聊天内容'),
        maxLength: 500,
        value: text,
        onChange: e => setText(e.target.value),
        placeholder: s('My friends all have one…', '我的朋友都有一个……')
      }), _jsx("button", {
        className: "dark",
        disabled: !text.trim() || blocked,
        children: s('Send', '发送')
      })]
    }), _jsx("small", {
      role: "status",
      children: state.count >= 20 ? s('Daily limit reached. Chat resets at 00:00 UTC.', '已达每日上限，聊天将在北京时间早上 8 点重置。') : state.until ? s('Chat refills in ', '聊天额度恢复倒计时 ') + Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0') : state.tokens + s(' tokens left · 50 per message · 20 daily', ' 剩余额度 · 每次 50 · 每日 20 条')
    })]
  });
}
function Feedback({
  s,
  t,
  data,
  change
}) {
  const [saved, setSaved] = useState(false);
  const options = [s('Yes', '是'), s('Partly', '部分'), s('No', '否'), s('Unsure', '不确定')];
  function update(key, v) {
    change(key, v);
    setSaved(false);
  }
  function download() {
    saveText('W8-feedback.txt', ['W8', ...t.feedback.map((q, i) => q + '\n' + (options[data.ratings[i]] || '—')), s('Suggestion', '建议') + '\n' + data.comment].join('\n\n'));
    setSaved(true);
  }
  return _jsxs("details", {
    className: "extra",
    children: [_jsx("summary", {
      children: s('Give feedback', '体验反馈')
    }), _jsx("p", {
      children: s('Optional. Download just your ratings and suggestion to share with the researcher yourself. Nothing is sent automatically. Leave out personal details.', '自愿填写。下载的文件只含评价和建议，可自行交给研究者。不会自动发送，请不要填写个人信息。')
    }), t.feedback.map((q, i) => _jsxs("label", {
      children: [q, _jsxs("select", {
        value: data.ratings[i],
        onChange: e => update('ratings', replace(data.ratings, i, e.target.value)),
        children: [_jsx("option", {
          value: "",
          children: "\u2014"
        }), options.map((v, j) => _jsx("option", {
          value: j,
          children: v
        }, j))]
      })]
    }, i)), _jsxs("label", {
      children: [s('What would you change?', '你会改进什么？'), _jsx("textarea", {
        value: data.comment,
        maxLength: 600,
        onChange: e => update('comment', e.target.value)
      })]
    }), _jsx("button", {
      className: "dark",
      disabled: !data.ratings.some(Boolean) && !data.comment.trim(),
      onClick: download,
      children: s('Download feedback', '下载反馈')
    }), saved && _jsx("p", {
      role: "status",
      children: s('Download requested. Share the file only if you wish.', '已请求下载。是否分享文件由你决定。')
    })]
  });
}
function Experience({
  s,
  lang,
  step,
  go,
  data,
  change
}) {
  const t = copy[lang],
    {
      answers,
      notes,
      post
    } = data;
  const [title, concept, scene, prompt, choices, explanation] = t.steps[step];
  const rows = evidence(answers);
  const early = evidence(answers, 3);
  const lead = leaders(early);
  const name = lead.length === 1 ? t.profiles[lead[0]] : lead.length ? s('Mixed interests', '多种兴趣') : s('Open profile', '暂不分类');
  const label = i => t.steps[i][4]?.[answers[i]] || '';
  const answer = i => [label(i), notes[i].trim()].filter(Boolean).join(' · ');
  const first = t.steps.findIndex((_, i) => i < 6 && answer(i));
  const selected = answers[step];
  const final = step === 6;
  const strongest = leaders(rows);
  const revisit = strongest.length ? strongest.map(i => t.prompts[i]) : [s('What, if anything, would you still notice without the posts or labels?', '如果没有这些帖子和标签，还有什么会让你注意到它？')];
  const previous = t.steps.findLastIndex((_, i) => i < step && answer(i));
  const updateNote = v => change('notes', replace(notes, step, v));
  const profileExplanation = lead.length ? s('Based on your choices in ', '根据你在以下步骤中的选择生成：') + lead.flatMap(tag => early[tag]).sort().map(num).join(' / ') + s('.', '。') : s('You have not selected a tagged reason in steps 01–03. There is no need to choose a label.', '你在前 3 步没有选择带标签的理由，可以保持不分类。');
  const follow = stages[step]?.tags[selected];
  const notePrompt = final ? s('What would you choose now, and why?', '现在你会怎么选？为什么？') : Number.isInteger(follow) ? t.prompts[follow] : step === 3 ? s('What words would you use instead?', '你更愿意怎样描述自己？') : s('What else comes to mind?', '还有什么想法？');
  const note = _jsxs("label", {
    className: "note",
    children: [notePrompt, " ", _jsx("small", {
      children: s('Optional', '可选')
    }), _jsx("textarea", {
      rows: "2",
      maxLength: 500,
      value: notes[step],
      onChange: e => updateNote(e.target.value),
      placeholder: s('In your own words…', '用自己的话记录……')
    })]
  });
  return _jsxs("section", {
    className: "chatbox-grid",
    id: "journey",
    children: [_jsxs("aside", {
      className: "thread-panel",
      children: [_jsxs("div", {
        className: "panel-heading",
        children: [_jsx("span", {
          children: s('Experience path', '体验路径')
        }), _jsxs("em", {
          children: [step + 1, "/7"]
        })]
      }), _jsx("div", {
        className: "thread-list",
        children: t.steps.map(([title, sub], i) => _jsxs("button", {
          "aria-current": i === step ? 'step' : undefined,
          className: i === step ? 'active' : '',
          onClick: () => go(i),
          children: [_jsxs("span", {
            children: [num(i), answer(i) ? ' ✓' : '']
          }), _jsx("strong", {
            children: title
          }), _jsx("small", {
            children: sub
          })]
        }, i))
      }), _jsxs("a", {
        className: "research-link",
        href: "#case-study",
        children: [s('Research behind W8', 'W8 背后的研究'), " \u2193"]
      })]
    }), _jsxs("section", {
      className: "chat-window",
      "aria-labelledby": "stage",
      children: [_jsx("div", {
        className: "rail",
        "aria-hidden": "true",
        children: t.steps.map((_, i) => _jsx("i", {
          className: i === step ? 'here' : answer(i) ? 'done' : ''
        }, i))
      }), _jsxs("div", {
        className: "inner",
        children: [_jsxs("div", {
          className: "eyeline",
          children: [_jsxs("span", {
            children: [num(step), " / 07 \xB7 ", concept]
          }), _jsx("button", {
            className: "switch",
            onClick: () => change('language', s('zh', 'en')),
            children: s('中文', 'English')
          })]
        }), _jsx("h2", {
          id: "stage",
          tabIndex: "-1",
          children: title
        }), !final ? _jsxs(Fragment, {
          children: [previous >= 0 && _jsxs("p", {
            className: "recall",
            children: [s('You said', '你之前说'), " \xB7 ", num(previous), " ", _jsx("q", {
              children: answer(previous)
            })]
          }), _jsxs("div", {
            className: "scene",
            children: [_jsx("img", {
              src: './labubu/' + stages[step].image,
              alt: s('Labubu collectible', 'Labubu 收藏玩偶')
            }), _jsx("p", {
              children: scene
            })]
          }), step === 3 && _jsxs("div", {
            className: "portrait",
            children: [_jsx("h3", {
              children: name
            }), _jsxs("p", {
              children: [profileExplanation, " ", s('This describes a few answers today. You can revise them at any time.', '这里只反映今天的几次选择，你随时可以回去修改。')]
            }), lead.map(tag => _jsxs("p", {
              children: [_jsx("b", {
                children: t.names[tag]
              }), " \xB7 ", early[tag].map(label).join(' / ')]
            }, tag))]
          }), _jsxs("fieldset", {
            children: [_jsx("legend", {
              children: prompt
            }), choices.map((v, i) => _jsxs("button", {
              className: "choice",
              "aria-pressed": selected === i,
              onClick: () => change('answers', select(answers, step, selected === i ? -1 : i)),
              children: [_jsx("span", {
                children: selected === i ? '✓' : String.fromCharCode(65 + i)
              }), v]
            }, i))]
          }), selected >= 0 && _jsxs("div", {
            className: "explain",
            role: "status",
            children: [_jsx("b", {
              children: concept
            }), " \xB7 ", explanation]
          }), note, _jsxs("div", {
            className: "nav",
            children: [_jsxs("button", {
              disabled: step === 0,
              onClick: () => go(step - 1),
              children: ["\u2190 ", s('Back', '上一步')]
            }), _jsxs("button", {
              className: "dark",
              onClick: () => go(step + 1),
              children: [step === 5 ? s('See report', '查看报告') : answer(step) ? s('Continue', '继续') : s('Skip', '跳过'), " \u2192"]
            })]
          })]
        }) : _jsxs("div", {
          className: "report",
          children: [_jsxs("div", {
            className: "opening",
            children: [_jsx("b", {
              children: first >= 0 ? s('Your first response', '最初的回答') : s('No responses yet', '还没有回答')
            }), first >= 0 ? _jsxs("blockquote", {
              children: ["\u201C", answer(first), "\u201D"]
            }) : _jsxs("button", {
              className: "link",
              onClick: () => go(0),
              children: [s('Start at step 01', '从第一步开始'), " \u2192"]
            })]
          }), strongest.length > 0 ? _jsxs(Fragment, {
            children: [_jsx("h3", {
              children: s('What came up', '你提到的线索')
            }), rows.map((ids, i) => ids.length > 0 && _jsxs("p", {
              children: [_jsxs("b", {
                children: [t.names[i], " \xB7 ", ids.map(num).join(' / ')]
              }), _jsx("br", {}), t.definitions[i], " ", ids.map(label).join(' / ')]
            }, i))]
          }) : _jsx("p", {
            children: s('No tagged choices yet. W8 does not infer a motive from skipped steps or free text.', '当前没有带标签的选择。W8 不会根据跳过的步骤或自由文本推断动机。')
          }), answers[3] === 0 || answers[3] === 1 ? _jsxs("p", {
            children: [_jsx("b", {
              children: name
            }), " \xB7 ", label(3), " \xB7 ", profileExplanation]
          }) : null, _jsx("h3", {
            children: s('Your responses to the feed', '你对模拟动态的反应')
          }), [4, 5].map(i => _jsxs("p", {
            children: [_jsx("b", {
              children: t.steps[i][1]
            }), " \xB7 ", answer(i) || s('Skipped', '已跳过')]
          }, i)), _jsx("h3", {
            children: s('Take another look', '换个角度想想')
          }), revisit.map(q => _jsx("p", {
            children: q
          }, q)), note, _jsxs("details", {
            className: "extra",
            children: [_jsx("summary", {
              children: s('Review or edit responses', '回顾或修改回答')
            }), t.steps.slice(0, 6).map(([v], i) => _jsxs("button", {
              className: "review",
              onClick: () => go(i),
              children: [_jsxs("b", {
                children: [num(i), " \xB7 ", v, " \u2197"]
              }), _jsx("br", {}), answer(i) || s('Skipped', '已跳过')]
            }, i))]
          }), _jsxs("details", {
            className: "extra",
            children: [_jsx("summary", {
              children: s('Already own one? Reflect on the purchase', '已经买过？回顾购买体验')
            }), _jsx("p", {
              children: s('Think about a purchase you actually made. These optional notes stay separate from the simulation.', '回想一次真实购买。这些可选笔记不计入模拟体验。')
            }), t.post.map((q, i) => _jsxs("label", {
              children: [q, _jsx("textarea", {
                rows: "2",
                maxLength: 500,
                value: post[i],
                onChange: e => change('post', replace(post, i, e.target.value))
              })]
            }, i)), post.some(v => v.trim()) && _jsxs("div", {
              className: "explain",
              children: [_jsx("b", {
                children: s('Compare the two moments', '对照两个时刻')
              }), _jsxs("p", {
                children: [s('During W8', '体验时'), " \xB7 ", answer(2) || first >= 0 && answer(first) || '—']
              }), _jsxs("p", {
                children: [s('After buying', '购买后'), " \xB7 ", post.find(x => x.trim())]
              }), s('Which expectations held up once the excitement passed?', '新鲜感过去后，哪些期待仍然得到了满足？')]
            })]
          }), _jsxs("div", {
            className: "paper-notes",
            children: [notes[6].trim() && _jsx("p", {
              children: notes[6]
            }), post.map((v, i) => v.trim() && _jsxs("p", {
              children: [_jsx("b", {
                children: t.post[i]
              }), _jsx("br", {}), v]
            }, i))]
          }), _jsx(Feedback, {
            s: s,
            t: t,
            data: data,
            change: change
          }), _jsx("p", {
            className: "fine",
            children: s('This reflection uses your own responses. It has no validated psychological scale and cannot tell you what to buy.', '报告仅根据你的自述整理。没有采用经验证的心理量表，也不会替你决定是否购买。')
          }), _jsxs("div", {
            className: "nav",
            children: [_jsxs("button", {
              onClick: () => go(5),
              children: ["\u2190 ", s('Back', '上一步')]
            }), _jsx("button", {
              className: "dark",
              onClick: () => window.print(),
              children: s('Print / Save PDF', '打印 / 保存 PDF')
            })]
          })]
        }), _jsx(Chat, {
          s,
          lang,
          chat: data.chat,
          change,
          step
        }), _jsx("p", {
          className: "fine",
          children: s('Answers, notes and chat clear on reload or reset. Only chat limits are stored in this browser. Please omit personal details.', '刷新或重置会清空回答、笔记和对话。浏览器只保存聊天额度。请勿填写个人信息。')
        })]
      })]
    }), _jsxs("aside", {
      className: "dashboard-panel",
      children: [_jsxs("div", {
        className: "panel-heading",
        children: [_jsx("span", {
          children: s('Influence signals', '影响线索')
        }), _jsx("em", {
          children: s('Counts', '次数')
        })]
      }), rows.map((ids, i) => _jsxs("details", {
        className: "signal",
        children: [_jsxs("summary", {
          children: [t.names[i], " ", _jsx("b", {
            children: ids.length
          })]
        }), _jsx("p", {
          children: t.definitions[i]
        }), ids.map(j => _jsxs("button", {
          className: "link",
          onClick: () => go(j),
          children: [num(j), " \xB7 ", label(j), " \u2197"]
        }, j)), !ids.length && _jsx("p", {
          children: s('No matching choice yet.', '暂无对应选择。')
        })]
      }, i)), _jsxs("div", {
        className: "report-card",
        children: [_jsx("span", {
          children: s('How to read this', '如何看这些数字')
        }), _jsx("p", {
          children: s('Each tagged choice adds one mention to one theme. Open a theme to see the choices. Counts reflect the prompts you saw and cannot measure strength or diagnose traits.', '每个带标签的选项只给一个主题计一次。展开主题可核对选项。次数受题目设计影响，不能衡量心理强度或诊断人格。')
        }), _jsxs("details", {
          children: [_jsx("summary", {
            children: s('All scoring rules', '全部计数规则')
          }), stages.map(({
            tags
          }, i) => _jsxs("p", {
            children: [num(i), " \xB7 ", tags.map((id, j) => String.fromCharCode(65 + j) + ' ' + (t.names[id] || '—')).join(' / ')]
          }, i)), _jsx("p", {
            children: s('Dashes, skips, typed text, feedback and navigation add nothing. Editing replaces the old choice. Step 04 uses the most frequent tags from 01–03. Ties stay mixed.', '横线、跳过、自由文本、反馈与翻页均不计数。修改会替换原选择。第 4 步取前 3 步中出现最多的标签，并列时显示多种兴趣。')
          })]
        })]
      })]
    })]
  });
}
function App() {
  const [lang, setLang] = useState('en');
  const [step, setStep] = useState(0);
  const [data, setData] = useState(blank);
  const [session, setSession] = useState(0);
  const s = (a, b) => lang === 'en' ? a : b;
  useEffect(() => {
    document.documentElement.lang = s('en', 'zh-CN');
  }, [lang]);
  function change(key, value) {
    if (key === 'language') setLang(value);else setData(d => ({
      ...d,
      [key]: value
    }));
  }
  function go(i) {
    setStep(i);
    requestAnimationFrame(() => {
      document.getElementById('stage')?.focus({
        preventScroll: true
      });
      document.getElementById('journey')?.scrollIntoView({
        block: 'start',
        behavior: 'instant'
      });
    });
  }
  function openGuide() {
    const guide = document.getElementById('guide');
    guide.open = true;
    guide.scrollIntoView({
      block: 'center'
    });
    guide.querySelector('input').focus({
      preventScroll: true
    });
  }
  function reset() {
    if (JSON.stringify(data) !== JSON.stringify(blank()) && !window.confirm(s('Clear this session, including notes, chat and feedback?', '清空本次体验的回答、笔记、对话和反馈吗？'))) return;
    setSession(x => x + 1);
    setData(blank());
    go(0);
  }
  const tagline = s('Social media → Desire → Reflective choice', '社交媒体 → 消费欲望 → 反思与选择');
  return _jsxs("main", {
    className: "chatbox-shell",
    children: [_jsx("div", {
      className: "top-strip",
      children: _jsx("span", {
        children: tagline
      })
    }), _jsxs("header", {
      className: "app-header",
      children: [_jsxs("a", {
        className: "brand",
        href: "#top",
        children: [_jsx("span", {
          className: "brand-mark",
          children: _jsx("img", {
            src: "./w8-logo.png",
            alt: ""
          })
        }), _jsxs("span", {
          children: [_jsx("strong", {
            children: "W8"
          }), _jsx("small", {
            children: "media desire lab"
          })]
        })]
      }), _jsxs("nav", {
        className: "chat-header-title",
        children: [_jsx("a", {
          href: "#prototype",
          children: s('Experience', '互动体验')
        }), _jsx("button", {
          onClick: openGuide,
          children: s('Chat with W8', '和 W8 聊聊')
        }), _jsx("a", {
          href: "#case-study",
          children: s('Research', '研究背景')
        })]
      }), _jsxs("div", {
        className: "header-actions",
        children: [['zh', 'en'].map(code => _jsx("button", {
          className: 'language ' + (lang === code ? 'active' : ''),
          "aria-pressed": lang === code,
          onClick: () => setLang(code),
          children: code === 'zh' ? '中文' : 'EN'
        }, code)), _jsx("button", {
          className: "reset-button",
          onClick: reset,
          children: s('Reset', '重置')
        })]
      })]
    }), _jsxs("section", {
      className: "case-hero",
      id: "top",
      children: [_jsxs("div", {
        className: "hero-copy",
        children: [_jsx("span", {
          className: "case-eyebrow",
          children: s('Interactive media literacy case study', '互动媒体素养案例研究')
        }), _jsx("h1", {
          children: s('Why do we suddenly want a Labubu?', '我们为什么会突然想要一个 Labubu？')
        }), _jsx("p", {
          children: s('You scroll past an unboxing. A friend clips one to their bag. Then you see “almost gone.” When, if ever, did you start wanting one?', '刷到一条开箱视频，看到朋友包上挂着同款，又瞥见“即将售罄”。如果你心动了，是从哪一刻开始的？')
        }), _jsxs("div", {
          className: "hero-actions",
          children: [_jsxs("a", {
            className: "primary-link",
            href: "#prototype",
            onClick: e => {
              e.preventDefault();
              go(step);
            },
            children: [step ? s('Resume', '继续体验') : s('Start the experience', '开始体验'), " \u2192"]
          }), _jsxs("a", {
            className: "secondary-link",
            href: "#case-study",
            children: [s('Research behind W8', 'W8 背后的研究'), " \u2193"]
          }), _jsxs("button", {
            className: "link",
            onClick: openGuide,
            children: [s('Chat with W8', '和 W8 聊聊'), " \u2197"]
          })]
        }), _jsx("div", {
          className: "process-line",
          children: [s('7 stages', '7 个阶段'), s('English / 中文', '中英双语'), s('No sign-in', '无需登录')].map(v => _jsxs("span", {
            children: [_jsx("b", {
              children: "\u2733"
            }), v]
          }, v))
        })]
      }), _jsxs("div", {
        className: "hero-visual",
        children: [_jsx("img", {
          src: "./labubu/product-1.webp",
          alt: s('Labubu collectible character', 'Labubu 收藏玩偶')
        }), _jsxs("div", {
          className: "hero-note",
          children: [_jsx("span", {
            children: s('What is Labubu?', 'Labubu 是什么？')
          }), _jsx("p", {
            children: s('A character from Kasing Lung’s The Monsters, Labubu appears in blind boxes, on bags and across social feeds. The same toy can be a private comfort or a public statement.', 'Labubu 来自龙家升的《The Monsters》，出现在盲盒里、包包上和社交动态中。同一个玩偶，既可以带来安慰，也可以表达个性。')
          })]
        })]
      })]
    }), _jsxs("div", {
      className: "section-kicker",
      id: "prototype",
      children: [_jsx("span", {
        children: s('Interactive prototype', '互动原型')
      }), _jsx("h2", {
        children: s('What kind of collector are you?', '你是哪一种收藏家？')
      })]
    }), _jsx(Experience, {
      s,
      lang,
      step,
      go,
      data,
      change
    }, session), _jsx(Research, {
      s,
      go
    }), _jsx("section", {
      className: "case-outcomes",
      children: [[s('Design', '设计思路'), s('The same character appears in different contexts. Change an answer to see which interpretation changes with it.', '同一个角色置于不同情境中。修改一次回答，看看哪些解读随之改变。')], [s('In the classroom', '课堂讨论'), s('Compare the community and scarcity scenes. Which caption would you change to give a viewer more room to decide?', '对比社群与稀缺情境。你会怎样改文案，让观看者有更多自主判断的空间？')], [s('Evaluation plan', '评估计划'), s('Invite 5–8 volunteers to try both the guide and the report. Ask which interpretations fit and where the tool missed their meaning. Effectiveness has yet to be tested.', '计划邀请 5–8 名志愿者试用问答和报告，了解哪些解读符合感受、哪些出现偏差。效果尚待检验。')]].map(([heading, body], i) => _jsxs("article", {
        children: [_jsx("span", {
          children: num(i + 3)
        }), _jsx("h2", {
          children: heading
        }), _jsx("p", {
          children: body
        })]
      }, i))
    }), _jsxs("footer", {
      className: "case-footer",
      children: [_jsx("strong", {
        children: "W8"
      }), _jsx("span", {
        children: tagline
      })]
    })]
  });
}
function Mount() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!ready) return;
    // Leave the loading screen in place until the first successful render.
    const fallback = document.querySelector('.fallback');
    if (fallback) fallback.hidden = true;
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [ready]);
  return ready ? _jsx(App, {}) : null;
}
dom().hydrateRoot(document.getElementById('root'), _jsx(Mount, {}), {
  onUncaughtError(error) {
    console.error(error);
    const fallback = document.querySelector('.fallback');
    if (fallback) {
      fallback.hidden = false;
      fallback.querySelector('p').textContent = 'W8 could not start. Reload the page or open a fresh copy. 页面启动失败，请刷新或重新打开文件。';
    }
  }
});
