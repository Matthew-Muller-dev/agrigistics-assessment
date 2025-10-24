# Setup Instructions
1. use one of the following node versions: `^20.19.0 || ^22.12.0 || ^24.0.0` for angular 20
2. run `npm i` in terminal
3. run `ng serve` in terminal

# Time Spent

I started off by setting up the file structure, adding some CSS variables and global styles. Then I moved on to creating a layout component for the left side navigation and right action bar. I also created a few shared components and initially wanted to build a generic button component that could handle all button variations in the system — but I realized it would take too much time, so I instead used a mixin and global styles to achieve a similar result.
This initial setup took a little over an hour.

Next, I worked on the table functionality — fetching data, sorting, and searching. This part went fairly smoothly since I already had an idea of the data flow, and AI helped speed up the writing of the sorting and search functions. I then moved on to the table styling, which took longer than expected (table CSS can be tricky). Altogether, this part took a bit over an hour as well.

Finally, I built out the overview section. The functionality was simple since the data was already available, and I used ng-templates for rendering. The data display itself didn’t take long, but I spent quite a bit of extra time tweaking the styling — probably more than I planned — which pushed me slightly over the intended three-hour mark.

TL;DR:

- File structure + base components/styling → ~1 hour
- Table functionality + styling → ~1 hour
- Overview section + final styling tweaks → ~1.5–2 hours

# Challenges

I like to approach new features by first understanding the full picture so that I can design solutions that are clean, maintainable, and easy to extend later. I also try to think early on about how different parts can be made generic or reusable.

With the limited scope and time of the assessment, I found it a bit challenging to decide which direction to take to best show my technical skills and knowledge. Since the project was built from scratch, even though it was just a single page, I caught myself wanting to spend time setting up a solid foundation for future extension.

To find a balance, I tried to incorporate as many of the things I know as possible without overcomplicating the single screen or going over the time limit. I used signals for data handling and state management, RxJS for the search input and debouncing, BEM for styling (though a bit rushed due to time), along with mixins, some global theming, and path aliasing for cleaner imports.

Overall, my goal was to demonstrate not just functionality, but also structure and scalability — focusing on how the solution could be built upon and maintained in a larger codebase.

I did spend more time than expected on the CSS. There were a few cases where styling didn’t behave as I initially intended — for example, realizing that you can’t apply a border-radius directly to <tr> elements, so the rounding needed to be handled on <td>s instead. I combined solutions from Stack Overflow and AI to come up with a more robust approach for the table styling.

# Improvements

Given more time, I would:
- Create shared components for the buttons and table to ensure consistent styling and functionality (for example, handling sorting in a uniform way).
- Refine and clean up the styles, improving naming to better follow BEM standards.
- Improve code formatting and spacing using Prettier or a similar tool to make the codebase look cleaner and more consistent.
- Remove any unused imports

# AI Tool Usage Reflection

## What/Which Tools
I used **GitHub Copilot** in VS Code and **ChatGPT**.

## Why/Where
I used AI to:
- **Generate boilerplate code** for structure and styling, such as the **button mixin** and **table styles**.
- **Debug CSS issues**, for example figuring out why the `text-overflow: ellipsis` wasn’t working with flexbox. After prompting Copilot, I got a clearer idea of the cause and was able to fix it.
- **Generate common logic** like the **sorting and searching** functionality, based on the base table search and sort interface I created.
- **Speed up typing** through AI-assisted **auto-completion**.
- **Generate mock data**, saving time that would’ve been spent manually writing it out.

## Critique

I don’t feel like there was a lot I could use AI for in this assessment. In general, I try not to rely on it too much — mainly using it for auto-complete or to generate commonly used logic.

Even with auto-complete, it can sometimes be frustrating when it inserts code I didn’t intend (for example, pressing Tab to indent and having it complete an entire line instead).

For the parts I did use it for, I can’t fault it too much — it doesn’t always follow my exact train of thought, and there were times I had to adjust or correct what it produced. But overall, it still helped improve productivity, especially when it got most of the solution right or gave me a useful starting point.