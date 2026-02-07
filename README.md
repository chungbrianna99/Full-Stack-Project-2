# Web Development Project 2 - *Flashcards!*

Submitted by: **Brianna Chung Z23744895**

This web app: **A responsive flashcards web app for studying pharmacology (and other subjects). Cards flip to reveal answers, can show images or text, and use category/subject/difficulty metadata to apply different visual styles.**

Time spent: **3** hours spent in total

## Required Features

The following **required** functionality is completed:


- [X] **The app displays the title of the card set, a short description, and the total number of cards**
  - [X] Title of card set is displayed 
  - [X] A short description of the card set is displayed 
  - [X] A list of card pairs is created
  - [X] The total number of cards in the set is displayed 
  - [X] Card set is represented as a list of card pairs (an array of dictionaries where each dictionary contains the question and answer is perfectly fine)
- [X] **A single card at a time is displayed**
  -X[ ] Only one half of the information pair is displayed at a time
- [X] **Clicking on the card flips the card over, showing the corresponding component of the information pair**
  - [X] Clicking on a card flips it over, showing the back with corresponding information 
  - [X] Clicking on a flipped card again flips it back, showing the front
- [X] **Clicking on the next button displays a random new card**

The following **optional** features are implemented:

- [X] Cards contain images in addition to or in place of text
  -  [X] Some or all cards have images in place of or in addition to text
- [X] Cards have different visual styles such as color based on their category
  - Example categories you can use:
    - Difficulty: Easy/medium/hard
    - Subject: Biology/Chemistry/Physics/Earth science

The following **additional** features are implemented:

* [X] List anything else that you added to improve the site's functionality!

## Video Walkthrough

Here's a walkthrough of implemented required features:

![Demo](Project2Demo.gif)
<img src='http://i.imgur.com/link/to/your/gif/file.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />


GIF created with ...  

[Kap](https://getkap.co/) for macOS


## Notes

Describe any challenges encountered while building the app.

I had many issues trying to move the "Next Card" button. While trying to move the flashcards so the user is able to physically able to see the "Next Card" button. After I added the images to the flashcards, my visuals started getting all messed up. It was like all the work I did to make the web application visually appealing went down the drain. In this case, I used Copilot to help me fix the positions of my elements. I also wanted my texts to match the colors in the backgrough that I chose. I have a web extention called Color Picker that helps me get the exact rgb and HEX color. I used the Hex color it gave me and added that to my code.

## License

    Copyright [2026] [Brianna Chung]

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.