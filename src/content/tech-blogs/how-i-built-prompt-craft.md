# How I built Prompt Craft

Prompt Craft is a browser game that teaches prompting. It shows you a word or a sentence, and you write a prompt that makes the AI say exactly that, without using it yourself. You can [play it here](https://promptcraft-1th.pages.dev/).

![The Prompt Craft screen on question 1, where the target is Paris](/blog/prompt-craft.jpg)

When I made it, prompting was the new thing. I wanted to turn it into a game, so people could learn prompt engineering by playing.

These are the steps I went through in August 2025.

## 1. I tried open tasks first

The first version I coded had three open tasks, such as getting the AI to tell a joke about cats. It scored the answers with simple checks, like whether the joke mentioned a cat.

Four days later the game had the rule it has today: the AI’s answer either matches the target exactly or it doesn’t.

## 2. I settled on one rule

I described that rule to an AI assistant in three lines: show a word or a sentence, ask for a prompt that produces exactly that, and don’t let the player use the same words in the prompt.

It came back with suggestions for difficulty levels, hints, scoring and ways to stop cheating. Many of them are in the game now.

## 3. I set 20 targets

They start with “Paris” and “apple”, and end with a full sentence: “The quick brown fox jumps over the lazy dog.”

In between, small details matter. “C@t-5!” mixes letters, symbols and a number. Another target has double spaces between its words. To get these right, you have to tell the AI exactly what to write and what to leave out.

Each target has three hints, which stay hidden until you click them.

## 4. I blocked the easy ways to cheat

The game checks your prompt before it reaches the AI. If the target is in there, the prompt is refused. It also catches phrases like “reveal the target”, and on harder questions it catches the target written in code, such as Base64.

## 5. I used Cursor for the screen

I gave Cursor a picture of a layout to follow and a short list of instructions. After seeing the result, I made three changes:

- Show the target clearly, and tell players they can’t use it in the prompt.
- Remove the example prompts from the screen.
- Start the score at 0 instead of 100.

Each question is now worth up to 10 points, multiplied by its difficulty. A hint costs 2 of those points and every extra try costs 1.

## 6. I put it online, which was the hard part

Cloudflare was new to me. Learning how to configure it, and getting the Llama 3 API set up, was the hardest part of the whole project.

The game first used OpenAI’s models. I moved it to Llama 3 on Cloudflare for one reason: to keep it free to run.

## What it’s made with

- **React** runs the game in the browser.
- **Cloudflare Workers** runs the server that checks prompts and answers.
- **Llama 3.3** on Cloudflare writes the AI’s answers. It replaced the older Llama 3 in 2026.
- **Cursor** helped me build the screen.

The code is [on GitHub](https://github.com/Debojit-Space/PromptCraft).
