STORY.push(String.raw`
@chapter 1|The Thorn-Cutter|village|Arc One · The Human World|Every spring the Briar creeps closer to Hollowmere. Every spring, somebody has to cut it back.
@bg village
@music hearth
@amb night
@wear village
@fx motes
@place Hollowmere, the last human village
The Briar grew nine feet in the night.
You know because you measured it. You always measure it. Nine feet of black thorn, thick as a man's wrist, leaning over the Marsh family's fence like a neighbour with bad news.
@show hettie suspicious
hettie(suspicious): Tell me that's a trick of the light, {name}.
you(determined): It's a trick of the light.
hettie(smirk): You're a terrible liar. It's my favourite thing about you.
You swing the billhook. The thorns part for you, the way they always have. They fight every other cutter in the village. For you, they only sigh.
hettie(neutral): Old Pell lost two fingers to that hedge last autumn. You've never had so much as a scratch.
? What do you tell her?
* "I'm careful. That's all." {p.guile+1; hettie.t-2; f.hid_gift} -> c1_hide
* "It listens to me. I don't know why." {p.heart+1; hettie.t+8; f.told_hettie} -> c1_tell
* "It's afraid of me. Good." {p.fire+1; hettie.r+5} -> c1_bold
== c1_hide
hettie(suspicious): Careful. Of course.
She lets it go, but she looks at your unmarked hands a moment longer than she needs to.
-> c1_after
== c1_tell
hettie(shock): Listens? Like a dog?
you(sad): Like something that's waiting for me to say the right word.
hettie(tender): Then don't say it, love. Whatever it is. Not until you've had supper.
-> c1_after
== c1_bold
hettie(joy): Ha! Someone ought to be.
You laugh with her. Behind you a single thorn turns, very slowly, to follow your voice.
@sfx thorns
-> c1_after
== c1_after
@hide hettie
You are twenty-four years old. You have a father who forgets what day it is, a sister who wants the whole world, and a debt to the miller. You have not had time to want anything yourself since you were twelve.
That was the year your mother walked into the Briar and did not walk out.
@bg cottage
@amb fire
@place The Ashby cottage
@show tobias smile
tobias(smile): There she is. Elowen, I've nearly finished the coastline.
He is holding up a map. It is a very beautiful map of nowhere you have ever heard of. And Elowen was your mother.
? He is looking at you with such joy.
* Let him have it. "It's lovely, my darling." {tobias.a+8; p.heart+1; f.kind_father} -> c1_father_kind
* Gently correct him. "It's {name}, Father." {tobias.t+6; p.guile+0; tobias.r+4} -> c1_father_true
== c1_father_kind
tobias(tender): I put the river in for you. The one you told me about, with the lights under it.
You kiss his forehead. You've never told him about a river. Perhaps she did.
-> c1_linnet
== c1_father_true
tobias(sad): {name}. Yes. Yes, of course it is. You have her way of coming through a door.
He folds the map smaller and smaller. Then he presses it into your hand. "Keep it. In case I forget where I put it."
@give map|Father's Map|A map of a country that shouldn't exist. The rivers are in the right places.
@set f.map
-> c1_linnet
== c1_linnet
@hide tobias
@show linnet joy
linnet(joy): I've been offered a place! On a ship! A real one, {name}, with a captain who swears and everything!
Linnet is twenty and has never once entered a room quietly. She smells of tar and apples and has a letter crushed in her fist.
linnet(smile): Ship's mapmaker. Father taught me well enough before... before. They sail in nine days. I can send money home.
You do the sum you always do. Two pairs of hands. One hedge. One man who cannot be left alone near a fire.
? Your sister is waiting for your face to do something.
* "Go. I'll manage. I always manage." {linnet.a+10; linnet.t+5; p.heart+1; f.blessed_linnet} -> c1_bless
* "And who holds the ladder when you're gone?" {linnet.a-6; p.fire+1; f.fought_linnet; linnet.r+4} -> c1_fight
* "Nine days. Let's talk after the thaw-feast." {linnet.t-4; p.guile+1; f.stalled_linnet} -> c1_stall
== c1_bless
linnet(cry): You're not even going to shout at me?
you(tender): I'll shout from the dock. Everyone will be mortified.
She hugs you so hard your ribs complain. It's the last ordinary thing that will ever happen to you.
-> c1_dusk
== c1_fight
linnet(angry): That's not fair. You chose the hedge.
you(angry): I was twelve, Lin. Nobody chose anything.
linnet(sad): Then choose something now. Anything. I can't stay small just so you're not lonely.
The door slams. The herbs swing on their strings. You're right, and she is right, and it doesn't help at all.
-> c1_dusk
== c1_stall
linnet(suspicious): You're managing me. You've got your managing voice on.
you(neutral): I don't have a managing voice.
linnet(sad): You used it on the miller. You used it on the priest at Mama's empty funeral.
She takes her shawl from the hook. "I'm going for a walk. When I come back, please just be my sister."
-> c1_dusk
== c1_dusk
@clear
@music suspense
@amb night
@bg edge zoom
@fx petals
@place The Briar, at dusk
By the time the lamps are lit, she hasn't come back.
You find the first flower at the end of Marsh Lane. Pink. Wide as your palm. Growing out of a black thorn in the last week of winter.
> The Briar has never bloomed. Not in my life. Not in anyone's.
There are hundreds of them. They have opened all along the hedge in the shape of an arch, and the light behind them is the colour of the inside of a shell.
And somebody is humming. You know the tune. Your mother used to sing it with your hair in her hands.
voice: "Sleep, my thorn, and sleep, my rose. Sleep till someone kind comes by..."
voice: "...and wake for no one but the one who knows. Ysmay, ysmay."
> The last word never meant anything. It was only a sound she made.
@show linnet closed
Linnet is standing in the arch with one hand raised. There is a bead of blood on the tip of her finger. It is very round and very red.
you(shock): Lin! Come away from there!
linnet(smile): Oh... it's not sharp at all, {name}. It said my name.
? You have one breath.
* Lunge for her. {p.fire+1; f.lunged; linnet.a+4}
* Speak to the thorns: "Give her back." {p.guile+1; f.commanded_briar; f.lore+1}
* Beg. "Please. Take me instead." {p.heart+1; f.offered_self}
@sfx thorns
@fx shake
@cg sleep
@music sorrow
The Briar closes around her as gently as a hand around a moth.
@if f.commanded_briar
For one instant it obeys you. Every thorn on the hill goes still. Then something underneath the hill, something vast and amused, says: "Not yet."
@end
@if f.offered_self
A tendril touches your cheek, curious. "We know," the hedge seems to say. "Why do you think we took her?"
@end
@if f.lunged
You hit the thorns with your whole body. They bend. They do not cut you. They simply will not let go of her.
@end
Her eyes close. She's breathing. She does not wake, not when you scream, not when the whole village comes with torches, and not when the first pink petal falls and lands on her mouth like a seal.
@next Linnet sleeps. The Briar blooms. And in all the world only one Ashby ever walked through that hedge.

@chapter 2|The Sleeping House|cottage|Arc One · The Human World|They carry Linnet home with roses in her hair. The roses do not wilt.
@bg cottage
@music sorrow
@amb fire
@wear village
@place Three days later
Thorn-sleep. The old women have a word for it, which means it has happened before.
@show hettie sad
hettie(sad): My nan said it takes one every thirty years. She said they never grow old and they never wake up. She said that was the mercy in it.
you(angry): That isn't mercy. That's a larder.
hettie(afraid): {name}...
@if f.told_hettie
hettie(tender): You told me it listens to you. So I've been thinking. What if it isn't the hedge that's listening? What if somebody's on the other side?
hettie(determined): I packed you a bag. I'm not a fool. I know your face.
@set f.hettie_bag
@else
hettie(suspicious): You're thinking something. You've had that crease since yesterday. If you were going to do something mad, you'd tell me?
You don't answer. She nods as though you had, and it hurts her.
@end
@hide hettie
Upstairs, under a loose board, is the box your father thinks he burned.
@bg cottage zoom
Your mother's things. A knife of cold iron, narrow as a willow leaf. A ring set with a dark red stone, warm to the touch. A jar of honey sealed with black wax. And a notebook, in a hand that slopes like rain.
? You'll have to travel light. The notebook is coming regardless. Read it now, or go straight to the packing?
* Read it by the fire until your eyes sting. {f.lore+1; f.read_notes; p.guile+1} -> c2_read
* There's no time. Linnet's hands are getting colder. {p.fire+1; linnet.a+3} -> c2_pack
== c2_read
The early pages are recipes. Then a list of six names, each with a little drawing. Blossom. Moon. Flame. Snowflake. Wave. Mask.
"Six Courts sit around one empty chair," she has written. "They tell their children it was always empty."
And on the last page, underlined until the nib tore through: "IT IS CALLING THE GIRLS. IF I GO, IT MAY FORGET THEM."
you(cry): She didn't leave us. She went in our place.
-> c2_pack
== c2_pack
? One more thing will fit in your belt.
* The iron knife. {f.item='knife'; p.fire+1; f.knife} -> c2_knife
* The red ring. {f.item='ring'; p.heart+1; f.ring} -> c2_ring
* The sealed honey. {f.item='honey'; p.guile+1; f.honey} -> c2_honey
== c2_knife
@give knife|The Iron Knife|Cold iron. It hums when something is lying to you, or possibly just when it's hungry.
Every story you were ever told agrees about iron. It sits against your hip like a promise.
-> c2_father
== c2_ring
@give ring|Mother's Ring|Dark red stone, always warm. Inside the band, one worn word you can't quite read.
It fits as though it had been waiting. For a moment the stone keeps time with your pulse.
-> c2_father
== c2_honey
@give honey|Black-Wax Honey|Honey from hives kept at the Briar's edge. In the old tales, a gift nobody can refuse.
You remember her at the kitchen table, pouring the wax. "Never pay them in gold," she'd said, as if to nobody. "Pay them in summer."
-> c2_father
== c2_father
@show tobias sad
Your father is in the doorway. His eyes are entirely clear, and that is much harder to look at than the fog.
tobias(sad): You're going after her.
you(sad): Which one?
tobias(tender): Both, I expect. You never could carry just one bucket.
@if f.kind_father
tobias(tender): I know I call you by her name. I do know, some of the time. You let me, and it's the kindest thing anybody does all day.
@end
? You could lie to him. He won't remember either way.
* "I'll be back by the thaw-feast. I promise." {f.promise_home; tobias.a+5; p.heart+1}
* "I don't know if I'm coming back." {tobias.t+8; tobias.r+5; f.honest_home; p.fire+1}
tobias(tender): Then I'll keep the lamp in the window. If I forget why, I'll keep it anyway.
@hide tobias
@show linnet closed
You sit with Linnet until the fire is low. There's a new rose behind her ear. You didn't put it there.
@if f.blessed_linnet
you(tender): You've got a ship to catch, you horrible girl. Six days. Don't you dare be late.
@end
@if f.fought_linnet
you(cry): I'm sorry. You were right. I'm choosing something now, all right? I'm choosing.
@end
@if f.stalled_linnet
you(cry): No managing voice. I'm just your sister, and I'm frightened, and I'm coming to get you.
@end
@clear
@bg edge
@music title
@amb wind
@wear travel
@fx petals
@place The arch of roses
Hettie walks you as far as the last fence post.
@show hettie cry
hettie(cry): I'll see to them both. Your father and your sleeping beauty. You see to you.
@if f.hettie_bag
She hands you the bag: bread, dry stockings, a flask, and a folded note she makes you swear not to open "until it's really bad."
@give rose|Hettie's Note|Sealed with a thumbprint of jam. For when it's really bad.
@end
hettie(determined): And if some faerie lord tells you you've got eyes like the evening, you kick him in the shins.
you(joy): What if I like him?
hettie(smirk): Then kick him gently.
@hide hettie
You turn to face the Briar. All your life you've cut it back. You put down the billhook.
? The thorns lean in, listening.
* "Let me through." {p.fire+1; f.lore+0}
* Hold out your bare hand and say nothing. {p.heart+1}
* Hum the lullaby. {f.hummed; f.lore+1; p.guile+1}
@sfx thorns
@if f.hummed
On the last word, ysmay, every flower on the hill turns its face to you.
@end
The hedge opens. It opens the way a crowd opens for a queen or for a hanging. You walk in, and it closes softly behind you.
@next You do not look back. If you had, you would have seen the lamp already lit in the window.

@chapter 3|Through the Briar|forest|Arc One · The Human World|There is a country on the other side of the thorns. It has been expecting you.
@bg edge zoom
@music suspense
@amb wind
@wear travel
There's no path. There's only the place the thorns are not.
You walk for an hour, or a night. The dark smells of roses and old rain. And all the while something walks beside you, on the other side of the leaves, keeping pace.
anon: Little cutter. Little ash-tree. How long your hair has grown.
you(afraid): Who's there?
anon: Someone who has been lying very still for a very long time. Tell me. Is the sky still blue?
? The voice is almost kind.
* "It was grey when I left. It smelled like snow." {f.kind_voice; p.heart+1; thessaly.a+8} -> c3_sky
* "Give me my sister and I'll describe it to you." {p.guile+1; thessaly.r+8} -> c3_bargain
* Say nothing. Walk faster. {p.fire+0; f.ignored_voice} -> c3_silent
== c3_sky
There is a long quiet. "Snow," says the voice at last, like someone tasting wine. "I had forgotten snow. Thank you."
> I should be more frightened than this. Why do I want to cry?
-> c3_out
== c3_bargain
It laughs, delighted. "Oh, you ARE one of mine. Ask me again when you've met the others, little ash. Ask me when you know what they did."
-> c3_out
== c3_silent
"Wise," the voice says, not offended. "They'll all want you to speak, on the other side. Remember that you had the good sense not to, once."
-> c3_out
== c3_out
@sfx whoosh
@bg forest
@music wonder
@amb forest
@fx motes
@place Aurelind, the country beyond the thorns
And then you step out into the light, and for a while you simply forget how to be afraid.
The trees are as tall as cathedrals. The mushrooms glow. A river runs between the roots, and there are lights moving under the water, exactly as your father drew it.
@if f.map
You unfold his map with shaking hands. The river. The three standing stones. The bridge. He has never been here. He has drawn it perfectly.
@end
you(tender): Oh, Mama. You tried to tell us.
@sfx thorns
@music suspense
@fx shake
Behind you, a branch breaks.
@cg hound
@sfx impact
It has the shape of a wolf the way a gallows has the shape of a door. It's made of black briar and wet red eyes. When it opens its mouth, there are roses growing in its throat.
> Run, or fight. Decide. DECIDE.
? The briar-hound gathers itself to leap.
* Run for the golden light between the trees. {f.met='auren'; p.guile+1} -> c3_run
* Stand your ground. {f.met='torrin'; p.fire+2} -> c3_stand
* Put out your hand, as you would to the hedge. {f.met='torrin'; f.tamed_hound; p.heart+2; f.lore+1} -> c3_tame
== c3_run
@cg off
@bg forest pan
You run. Roots snatch at your boots. The hound's breath is on your neck, sweet and rotten, and then the whole wood turns gold.
@fx flash
@sfx magic
@music court
@show auren determined
A man is standing in front of you with his sleeves rolled up and light pouring off his hands like water. The hound hits the light and comes apart in a rain of petals.
auren(smile): You can breathe now. In fact I'd recommend it.
He is the most beautiful person you've ever seen, and he's a little out of breath, and there's a leaf in his hair.
auren(shock): You're human.
you(determined): You're observant.
auren(joy): Not usually. I'm told it's my greatest flaw. Auren Vale. Prince of Blossoms, professional disappointment to my mother. And you came through the Briar on foot. Nobody comes through the Briar.
@set auren.a+8; auren.x+8; auren.t+4
You notice that his hand is trembling. He sees you notice and puts it behind his back.
-> c3_torrin_arrives
== c3_stand
@cg off
@bg forest pan
You plant your feet, and you scream at it. No words. Just twelve years of hedge.
@if f.knife
The iron knife is in your hand. The hound lunges, and you open it from jaw to shoulder. It shrieks like green wood in a fire.
@else
You snatch up a fallen branch and hit it across the eyes so hard the branch explodes.
@end
@music battle
@show torrin shock
A blade the length of your body comes down out of nowhere and pins the thing to the earth.
torrin(joy): Did you just HIT it?
He's enormous. There's a scar down one eye, red hair tied up in a soldier's knot, and he is looking at you as though somebody had finally told him a good joke.
torrin(smirk): I've had captains who'd have wet themselves. Torrin Ashgrave, of the Embers. Who in all the fires are you?
you(determined): Tired.
torrin(joy): Ha!
@set torrin.a+10; torrin.x+8; torrin.r+12
-> c3_auren_arrives
== c3_tame
@cg off
@bg forest zoom
You hold out your hand. It is the stupidest thing you've ever done.
The hound stops. It smells your palm. The red eyes dim to the colour of embers, and very slowly it lies down and puts its terrible head on your boot.
@music romance
@show torrin shock
torrin(shock): ...I have hunted those things for nineteen years.
The man who says it has a sword as long as you are, and has clearly forgotten he's holding it.
torrin(suspicious): Nineteen years. Never once occurred to me to pet one. Torrin Ashgrave, of the Embers. And I'd dearly like to know what YOU are.
you(sad): I'm a hedge-cutter.
torrin(tender): No, lass. I don't think you are.
@set torrin.a+10; torrin.x+6; torrin.t+6; torrin.r+8
The hound sighs, comes undone into loose petals, and is gone.
-> c3_auren_arrives
== c3_torrin_arrives
@show torrin suspicious right
torrin(suspicious): Prince. You're bleeding light on my hunting ground.
auren(smirk): General. You were late, so I improvised.
The second man is a wall with a scar and a sword. He looks at you, at the petals, at the sealed hedge behind you. His whole face changes.
torrin(shock): She came THROUGH?
@set torrin.a+3
-> c3_end
== c3_auren_arrives
@show auren shock left
@sfx magic
auren(shock): General, step away from the... oh.
Gold light goes out like a snuffed candle. The newcomer is all sunlight and good tailoring, with a leaf in his hair and an expression that keeps changing its mind.
auren(smile): Forgive me. I came to rescue somebody. I see I'm surplus. Auren Vale, Prince of Blossoms.
torrin(smirk): She hit it with a stick, Highness.
@if f.tamed_hound
torrin(smirk): I'm lying. She petted it. The truth sounded madder.
@end
@set auren.a+4; auren.x+4
-> c3_end
== c3_end
you(determined): My sister was taken by the thorn-sleep. I'm here to wake her up. Which of you do I talk to?
The two of them exchange a look. You've seen that look before, over your father's head, on the faces of doctors.
auren(tender): You'd have to talk to all of us, I'm afraid. In three nights the six Courts meet under one roof for the first time in thirty years. You couldn't have timed it better.
auren(smile): Or worse.
torrin(suspicious): She'd be safer on the road with me than in your mother's house, and you know it.
? Two hands are held out to you.
* Take the prince's arm. "I'll be your guest, then." {auren.a+6; auren.t+4; torrin.j+4; c.Blossoms+1; f.arrive='auren'}
* "The General can walk with me. I like his honesty." {torrin.a+7; torrin.t+6; auren.j+4; auren.r+3; c.Embers+1; f.arrive='torrin'}
* Walk between them. "I know how to use my own feet." {p.fire+1; auren.r+5; torrin.r+5; f.arrive='self'}
@if f.arrive=='auren'
His arm is warm through the linen. He walks you around every root as if you were made of glass. You're not sure whether you hate it.
@end
@if f.arrive=='torrin'
torrin(blush): Honesty. Hah. Don't spread that about.
He shortens his stride to match yours and doesn't mention it.
@end
@if f.arrive=='self'
Behind you, you hear the General murmur, "I like her." And you hear the prince, very quietly, not laughing: "Yes. That's the trouble."
@end
@next Above the trees, a palace the colour of morning. And at every window, someone watching.
`);
