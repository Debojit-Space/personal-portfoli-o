# How I built my chatbot

My chatbot answers questions about me, my work and my writing. It sits in the corner of every page on this website, and it has [its own page here](https://chat.debojitbanik.com).

![The chatbot open on my homepage, with three starter questions to pick from](/blog/chatbot.jpg)

I built the first version in August 2025, and it did its job well for its time. In December 2026 I upgraded it to a newer model, Gemma 4, and gave it much more to talk about.

## 1. I built the first version with RAG

In 2025, RAG was the new thing. It means the app first searches your documents, then gives the pieces it finds to an AI model to write the answer.

I used Cloudflare’s ready-made version, called AutoRAG at the time. I gave it four files: one about me, one article and two stock write-ups. It split them into 41 small pieces, called chunks, and Llama 3.3 wrote the answers.

A small app on Cloudflare Workers connected it to a chat page and to a bubble on my website. With that, visitors could ask my website a question and get an answer.

## 2. I decided it was time for an upgrade

A lot changed in the months after that. I had new projects, new articles and more videos, and AI models had moved on too.

The next version had four goals:

- Know everything that’s on my website.
- Use a newer model.
- Remember the conversation, so people can ask follow-up questions.
- Match the new look of the website.

## 3. I moved to Gemma 4

Gemma 4 is Google’s open model, and it runs on Cloudflare, where the chatbot already lived. In a comparison of a few models, it came out as the best fit: all five test questions right, at a low price.

It can also read a lot at once: up to 256,000 tokens, which are the small pieces of words that a model reads. That made the next step possible.

## 4. I gave it my whole website

All the text on my website is about 17,000 tokens, so it fits in one go. Now the chatbot gets everything with every question: my articles, projects, games, experience, links and latest posts.

This keeps the design simple, because there is nothing to split or search. If the website grows several times over, I can bring RAG back for the articles.

## 5. I added a Sync button

I wanted the chatbot to keep up with the website easily, so my admin page now has a button for it.

1. When the website is built, it collects all its text into one file.
2. I press **Sync chatbot**, and a copy of that file is saved in Cloudflare’s storage.
3. The chatbot starts using the new copy within about two minutes.

New YouTube, Substack and X posts reach it by themselves.

## 6. I made it nicer to talk to

- Answers appear as they are written.
- It remembers the conversation, so you can ask a follow-up.
- It links to the projects and articles it mentions.
- It has three starter questions, for when you don’t know what to ask.
- It works on phones and in dark mode.

It sticks to what’s on my website and says so when it doesn’t know something. Each visitor gets 20 questions a day, so there’s enough for everyone.

## What it’s made with

- **Cloudflare Workers** runs the chatbot, as it has since the first version.
- **Gemma 4** on Cloudflare Workers AI writes the answers.
- **Cloudflare KV** stores the copy of my website’s text.
- **Claude** wrote the code for the upgrade.

The code is [on GitHub](https://github.com/Debojit-Space/PortfolioChatApp).
