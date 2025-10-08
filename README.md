# React + TypeScript + Vite + Tailwindv4

## Getting started

Run `npm i && npm run dev`

## Retro

- How efficiently can the distinct names be determined? Can the number of API calls be reduced?*

Short answer: no. Real answer ? maybe. Worst case, we need to scan every single hue, which will end up being 360 calls (every possible hue 1 degree apart for each given S/L value) to the api. However, we CAN actually save some api alls with a best case scenario. The more even the spread of colors are and the longer of degrees of hues they utilize, means the less number of api calls that are needed to get all hue colors within that range. So with that said, instead of manually checking every single hue, we can do a coarse/fine tuning approach where we can pick an arbitrary value (say x) that we can use as the number of steps to make the api call. So if x = 10, 360/10 = 36 api calls only to get the broad range of colors. Then under the assumption that all names are unique, we can intelligently check the "gaps" between certain jumps if the names are different. So for example if 10 degrees is "red", and 20 degrees is still "red", then we can safely say, given the previous assumption, that there is nothing between those hues and "red" just has a very long spectrum so we can skip 10 api calls right there! You continue this process checking all gaps creating from the 10degree jump until you reach the end. 

- Do all colors need to be rendered at once?

No. I went into more detail in the below answers as well, but the interaction between each color and the user is not "heavy", so there really is no need to have it all rendered at once. Only visible colors need to be in the DOM. However, given that the number of colors are pretty small (45 colors for the given example etc), we don't need to worry about virtualizing and windowing. If the DOM nodes get very large, we can futher invest in more optimization techniques here to avoid scroll performance taking a hit (browser has to recalculate layout for all DOM nodes on scroll), the initial load time being poor (painting all the DOM nodes at once takes some time), memory skyrocketing (each node uses memory, so if you have a lot, memory performance can be poor especially on mobile). To remedy this we can use a lazy loading approach where we render on scroll, or a virtual scrolling approach where we render elements that are only visible (windowing).

- When will the API calls be made?

So I used a two fold strategy here. Given that we have default values for the sliders, and that we are not dynamically calling the api (the user must click on a button), we can actually prefetch a little intelligently based on the assumption that the user will most likely click on the button before fiddling with the sliders. So with that said, we can prefetch all the hues for the default S and L values and cache it so the user can feel instant feedback when calling the API for the first time. If the user ends up changing the slider values, we then, at that point, fetch all the possible hues.

- What is the best user experience for selecting S and L values?

Sliders! Given that the range of S and L values are so large, other form elements don't really apply here. Also given the nature of S and L values being "steps" acting as input for some other action, it screams sliders. We can intelligently have the sliders debounced as well (shadcn/radix has a built it API for this via onValueCommit) so that we can be efficient with our rendering. We can also make the assumption that there will be users who want to "play" around with the sliders "one at a time" as well. If this is the case, then the UX may have been better being dynamic instead of generated via a button -- this way the user can change the S and L sliders individually and instantly see the colors change. Howewver, given that the in memory cache I created is unbounded, this can easily lead to memory issues (left a comment in the cache file explaining with more detail what we can do to further optimize that as well). With that said, I made it in a way where we can easily swap out the UX here and make it dynamic for these use cases.

- What sort of feedback will the user receive? How will loading times be handled?

I am using a progressive loading practice here for user feedback. Instead of waiting until all calls complete which has negative experiences such as user not seeing anything for a couple of seconds, the app feeling slow, no sense of progress, and users can think the app is unresposive, we can actually render items as we find them! This also eliminates the use of skeletons everywhere. We can still have them, but given that the typical call to the color api is around 100ms, having loaders will feel janky. The faster the user sees items and can interact with the UI the better. Also, given that the items we are loading are low priority (not something that needs all items to be rendered at once to continue, is not super interactive where users may feel annoyed if position changes, and is not an infinite scroll which would cause crazy layout shifts), we can say with prety high confidence that this UX may be better for this specific use case.
