# How I built my chatbot

My chatbot answers questions about me, my work and my writing. It sits in the corner of every page on this website, and it has [its own page here](https://chat.debojitbanik.com).

![The chatbot open on my homepage, with three starter questions to pick from](/blog/chatbot.jpg)

I built it twice. The first version, in August 2025, used RAG, which was the new thing back then. In December 2026 I rebuilt it with Claude: I said what I wanted and made the choices, and Claude wrote the code.

## 1. I started with RAG

RAG means the app first searches your documents, then gives the pieces it finds to an AI model to write the answer.

I used Cloudflare’s ready-made version, called AutoRAG at the time. I gave it four files: one about me, one article and two stock write-ups. It cut them into 41 small pieces, called chunks. Llama 3.3 wrote the answers.

A small app on Cloudflare Workers connected it to a chat page and to the bubble on my website.

## 2. I found out why the answers were weak

By December 2026 the chatbot felt dated, and its answers weren’t relevant or interesting. I blamed the old model and the chunking, so I asked Claude to go through the code and test it.

The model was old. The chunk size was fine. The bigger problem was that the chatbot hardly knew anything:

- Its four files were from August 2025. Asked where I work, it said the documents didn’t specify.
- It had no contact details and nothing about my YouTube videos.
- The search let in weak matches, up to 25 pieces for one question.
- Each message was sent alone, so it couldn’t follow a conversation.

## 3. I took the search out

All the text on my website is about 17,000 tokens, the small pieces of words that a model reads. The new model can take 256,000 at once. So there was no need to search.

Now the chatbot gets everything with every question: my articles, projects, games, experience, links and latest posts. A search can’t miss the right piece if there is no search.

The catch is that each question uses more of my free AI allowance. If the website’s text grows several times over, search will make sense again.

## 4. I changed the model

Claude tried five models that Cloudflare offers, using the same shortened version of my content. These are the results:

| Model | What happened |
|---|---|
| Gemma 4 26B | Got all five test questions right, at a low price |
| GPT-OSS 120B | Accurate, but wordier and more expensive |
| Qwen 3.8 27B | Got my current work status wrong |
| GLM 4.7 Flash | Cheapest, but ignored its rules when asked to |
| DeepSeek V4.1 Flash | Not available on the free plan |

Gemma 4, Google’s open model, is the one it uses now.

## 5. I asked for a Sync button

I didn’t want to run a script every time I changed something on the website. So I asked for a button on my admin page.

1. When the website is built, it collects all its text into one file.
2. I press **Sync chatbot**, and a copy of that file is saved in Cloudflare’s storage.
3. The chatbot starts using the new copy within about two minutes.

New YouTube, Substack and X posts reach it without the button. It knows the titles of my videos, but not what I say in them.

## 6. I gave it rules and limits

The chatbot may only use what’s on my website, and it should say so when it doesn’t know something. It doesn’t give advice on buying or selling stocks.

It runs on Cloudflare’s free plan, and my other AI apps share the same daily allowance. So that one person can’t use it all up, each visitor gets 20 questions a day.

## 7. I put it online, and the build failed

The new code was ready, but Cloudflare refused to build it. The message said the build token belonged to a user who had left my organization. I’m the only person in my account.

I tried two other tokens, and it still failed. The cause turned out to be an old token from August 2025, still saved in the chatbot’s build settings. I deleted it, and the next build worked.

## What it’s made with

- **Cloudflare Workers** runs the chatbot.
- **Gemma 4** on Cloudflare Workers AI writes the answers.
- **Cloudflare KV** stores the copy of my website’s text.
- **Claude** wrote the code for the new version.

The code is [on GitHub](https://github.com/Debojit-Space/PortfolioChatApp).
