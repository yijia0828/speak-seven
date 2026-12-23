const days = [
  {
    title: "第1天 · 和老朋友聊近况",
    focus: "先说整体感受，再聊一件最近常做的事，最后问问对方。",
    prompt: "Hey, how have you been?",
    follow: "How'd you get into that?",
    example: "Pretty good! I've been going for walks after dinner lately. I found a little park nearby where people play jazz on Friday nights. How about you?",
    drill: "想象偶遇老朋友，先不看示范，录一段回答，最长六十秒。保留录音，第七天再听。",
    transfer: "Hey, it's been a while! What have you been up to on weekends?"
  },
  {
    title: "第2天 · 讲一次意外经历",
    focus: "用过去时交代原计划、意外和结局。",
    prompt: "Have you ever had a trip go completely off the rails? What happened?",
    follow: "What did you do once you realized what was going on?",
    example: "We took a train to the beach last summer. Half an hour in, we saw mountains instead of water. Turns out we'd gotten on the wrong train. We ended up hiking that day in flip-flops.",
    drill: "只记住三个词，按原计划、意外、结局的顺序讲一遍。再讲一次，补上当时的反应。",
    transfer: "Tell me about a time you tried to cook something and it didn't go as planned."
  },
  {
    title: "第3天 · 帮人认出一件东西",
    focus: "先说颜色和形状，再给出能把它和同类物品区分开的细节。",
    prompt: "I'm at the lost and found, and they've got a bunch of water bottles here. What does yours look like?",
    follow: "I see two like that. Is there anything on yours that would help me tell them apart?",
    example: "It's a tall, dark green bottle with a silver cap. There's a little dent near the bottom. If you turn it around, you'll see a faded sticker of a frog on a skateboard.",
    drill: "挑一件身边的物品，假装对方看不见它。先描述外观，等对方追问时再说最特别的标记。",
    transfer: "I'm picking up your suitcase at baggage claim. How will I know which one is yours?"
  },
  {
    title: "第4天 · 聊聊电影值不值得看",
    focus: "先表态，用一个具体场景说明理由，再说谁可能喜欢这部电影。",
    prompt: "I'm thinking about seeing that new comedy tonight. Was it any good?",
    follow: "What was the funniest part without giving too much away?",
    example: "I liked it, but it took a while to get going. There's a scene where two neighbors try to return the same stolen lawn mower. I was still laughing about it on the way home. If you like awkward humor, I'd say go for it.",
    drill: "用一句话表态，再讲一个不剧透的片段。第二遍把听众换成口味不同的朋友，调整推荐理由。",
    transfer: "My book club needs a short novel for next month. Would you recommend the one you just finished?"
  },
  {
    title: "第5天 · 向朋友解释产品",
    focus: "从对方遇到的麻烦说起，用一个操作说明产品能帮上什么忙。",
    prompt: "I keep buying groceries I already have. How does that shared shopping list app work?",
    follow: "What happens if my roommate and I are shopping at the same time?",
    example: "You and your roommate use the same list on your phones. Say you grab a carton of eggs and check it off. It disappears from your roommate's list right away, so you don't both come home with eggs.",
    drill: "选一个日常小麻烦，用三句话讲清楚谁遇到了问题、做了什么操作、结果有什么变化。",
    transfer: "I always lose track of who paid for what on group trips. How would that expense tracker help?"
  },
  {
    title: "第6天 · 说清楚一场误会",
    focus: "先回应对方的理解，再说清原意，最后确认下一步。",
    prompt: "Wait, I thought you said dinner was canceled. Why is everyone heading to the restaurant?",
    follow: "So what time should I get there?",
    example: "Sorry, I should've been clearer. We canceled the reservation at the pizza place, but we're still meeting for dinner. We're going to the diner across the street at seven. Can you make it?",
    drill: "把容易混淆的两个信息分别说清楚，重读发生变化的部分。最后用一个简短的问题确认安排。",
    transfer: "Hang on, I thought you wanted me to rewrite the whole report. Did you just mean the first page?"
  },
  {
    title: "第7天 · 近况复测与陌生情境迁移",
    focus: "用第一天的原题复测，再换到陌生场景，练习即兴补充细节和自然接话。",
    prompt: "Hey, how have you been?",
    follow: "What's been the best part of that so far?",
    example: "I've been doing pretty well. I joined a community garden a few weeks ago. Yesterday I picked my first tomato, and I ate it right there by the fence. What's new with you?",
    drill: "先不看示范也不听旧录音，用最多六十秒回答原题并录音。对比两次的停顿和细节，再直接回答迁移题，最后也问对方一个问题。",
    transfer: "Hi, is this your first time at a repair café too? What did you bring in, and what's wrong with it?"
  }
];
