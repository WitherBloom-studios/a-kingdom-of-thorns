STORY.push(String.raw`
@chapter 7|The Concord|council|Arc Three · Court Politics|Six thrones. One table. Nobody at it is telling the truth.
@bg council pan
@music court
@amb palace
@wear blossom
@place The Round, neutral ground of the six Courts
You learn a great deal about a country from where it puts its chairs. These are in a circle, so that nobody is at the head. And every one of them has been moved back a careful yard from the pale scar in the middle of the floor.
@show osric smile
osric(smile): Speak plainly. Don't thank anyone, don't promise anyone anything, and don't eat the plums. You'll do very well.
@hide osric
@show ilvane neutral left
@show ignatia suspicious right
ilvane(neutral): The Concord recognises the mortal. Briefly.
? You step into the circle, on to the pale stone.
* Speak from the heart. Tell them who Linnet is. {p.heart+1; f.speech='heart'; c.Frost+1; c.Tides+1; soren.a+4; maris.a+6} -> c7_heart
* Speak like a lawyer. "What does the tithe actually buy?" {p.guile+1; f.speech='guile'; c.Dusk+1; c.Tides+1; idris.r+8; maris.r+8} -> c7_guile
* Speak like a storm. "You're eating children." {p.fire+1; f.speech='fire'; c.Embers+1; c.Blossoms-1; ignatia.r+10; torrin.a+4} -> c7_fire
== c7_heart
You tell them she sings when she's cooking, off key, on purpose. You tell them about the ship. You tell them she once walked eleven miles in the rain to bring you a lemon, because you'd said, a month before, that you wondered what they tasted like.
No one is fanning themselves. Queen Maris is looking hard at the table.
-> c7_vote
== c7_guile
you(suspicious): Thirty years a sleeper, you say. But my friend's grandmother remembered three. That isn't a tithe. That's a meter running. What's getting thirstier?
Maris's gold eyes go slowly to Ilvane. "Yes," she says. "I'd been wondering that myself."
-> c7_vote
== c7_fire
ignatia(joy): She's not wrong. I've always said it wants a better word than TITHE.
ilvane(angry): You signed it, Ignatia.
ignatia(smirk): I sign a great many things. I was told it was farmers.
-> c7_vote
== c7_vote
@hide ignatia
@show soren sad right
soren(sad): Frost votes to wake the girl. Frost has always voted so.
@hide soren
@show idris neutral right
idris(neutral): Dusk abstains. I'd like it noted that I'm doing so in a marked manner.
@if f.idris_secret
His eyes touch yours, and for once there's no joke in them. Later, he seems to be saying. There's a reason. Later.
@end
@hide idris
@show maris neutral right
maris(neutral): The Tides will vote when somebody tells us why the harbour at Selwyn is full of roses.
There's a silence like a held breath.
ilvane(neutral): ...The Briar is spreading. In every Court. We didn't wish to alarm anyone.
@sfx impact
The room erupts.
@clear
@show auren determined
auren(determined): It isn't spreading. It's waking up. We've all been hearing her for a year. Say so, Mother. Or I will.
@set auren.r+6
The Queen of Blossoms looks at her son as if he were a vase that had spoken.
@show osric tender right
osric(tender): If I may. There's a precedent. The oldest law says the Briar answers to one bloodline. If this young woman is what I think she is, she may be able to speak with it. Persuade it to release the sleepers. She'd need the consent of the Courts, one by one, under their own roofs.
ilvane(smile): What a sensible suggestion.
> Too sensible. Too quick. But it's the only door anyone has opened.
@hide osric
@hide auren
And so by sunset, you, a hedge-cutter, are the Concord's official envoy. You've been given a seal, a horse, and one night to choose who stands beside you.
? An alliance now will echo at the end. Whom do you court first?
* The Court of Dusk. Knowledge is the sharper knife. {c.Dusk+2; f.alliance='Dusk'; idris.t+6; idris.a+4} -> c7_dusk
* The Court of Embers. You'll need an army before this is over. {c.Embers+2; f.alliance='Embers'; torrin.a+4; torrin.r+4} -> c7_ember
* The Court of Frost. They voted for Linnet without being asked. {c.Frost+2; f.alliance='Frost'; soren.t+6; soren.a+4} -> c7_frost
* The Court of Tides. Maris asks the right questions. {c.Tides+2; f.alliance='Tides'; maris.t+10} -> c7_tides
== c7_dusk
@show idris smirk
idris(smirk): An alliance with Dusk. You realise that we'll have to be seen in public. I'll need to buy a second expression.
idris(tender): You'll have my library, my spies, and the truth, in that order. The last one may take me a while. Be patient with me.
-> c7_eve
== c7_ember
@show torrin smile
torrin(smile): She'll test you. She tests everyone. But she never breaks her word once it's given in fire. It's the best thing about her. It's nearly the only thing.
-> c7_eve
== c7_frost
@show soren tender
soren(tender): No one has asked us to anything in a hundred years. I'm afraid my steward wept.
soren(smile): I'm afraid I nearly did.
-> c7_eve
== c7_tides
@show maris smile
maris(smile): You choose like a sailor. Good. Take this. If you're ever drowning, literally or otherwise, break it.
@give glass|Tide-Glass|A drop of the living sea. Break it, and the Tides will come.
@set f.tideglass
-> c7_eve
== c7_eve
@clear
@bg garden
@music romance
@amb night
@place That evening
@if f.danced=='auren' || f.visited=='auren'
@show auren tender
auren(tender): I've broken it off with Celandine. She said, "Thank the roots," and asked if she could keep the horse.
@set f.auren_free
auren(blush): I'm not asking for anything. I only wanted you to know there's nobody standing in the way now but me.
@if f.kissed_auren
He doesn't kiss you goodnight. He takes your hand, turns it over, and presses his lips to the inside of your wrist, and it's considerably worse.
@set auren.x+6
@end
@else
@show auren neutral
auren(neutral): I hear you were magnificent. I hear a certain king is walking about looking almost pleasant. Careful with that one. He keeps things.
? He's trying very hard to sound as if he didn't mind.
* "Are you jealous, Your Highness?" {auren.x+8; auren.j+3; p.guile+1}
* "I can look after myself." {auren.r+5; p.fire+1}
auren(sad): Horribly. Or: I know. I know you can. Those are the two answers. I've been practising them both.
@set f.auren_free
@end
@next At first light you ride east, where the sky is red at noon and they settle their arguments in a ring of fire.

@chapter 8|The Court of Embers|ember|Arc Three · Court Politics|In the Embers a promise is only a promise if you can hold it while it burns.
@bg ember pan
@music battle
@amb fire
@fx embers
@wear travel
@place The Court of Embers
The road is black glass. The mountain breathes. Along the walls of the citadel hang the shields of everyone who ever failed to take it, and there's a very long wall.
@show torrin sad
torrin(sad): Before we go in. People here will salute me. Don't think well of them for it. They're saluting Winterhold.
@if f.torrin_scar
You take his hand, briefly, where nobody can see. His fingers close so hard on yours that you feel the bones move.
@set torrin.a+5; torrin.t+4
@else
you(sad): What's Winterhold?
torrin(neutral): A town. It used to be.
@end
@bg arena
@show ignatia smirk right
ignatia(smirk): The envoy! Good. You'll want my consent for your sister. I'll want to know that you're worth it. That's how we do things.
@sfx impact
The ring of fire goes up around you with a sound like a sheet tearing.
ignatia(neutral): The rule's old. You put your hand in the brazier and you make one vow. If you mean it, the fire knows. If you don't, well, you've another hand.
torrin(angry): Majesty, she's MORTAL.
ignatia(suspicious): Then she'd best mean it.
@if f.honey
You think of the jar at your belt. Pay them in summer.
@end
? The coals are white at the heart.
* Put in your hand. "I'll wake my sister or die of it." {p.fire+1; f.vow='linnet'; ignatia.r+15; c.Embers+2; f.scarred_hand} -> c8_linnet
* Put in your hand. "I'll never make a bargain that someone else has to pay for." {p.heart+2; f.vow='bargain'; ignatia.r+18; c.Embers+2; f.scarred_hand; soren.r+4} -> c8_bargain
* Offer the Queen the black-wax honey instead. [f.honey] {p.guile+2; f.vow='none'; ignatia.a+15; c.Embers+3; f.honey=false; f.used_honey} -> c8_honey
* Refuse. "I don't perform for people who burn towns." {p.fire+2; f.vow='refused'; torrin.r+15; torrin.a+8; c.Embers-1; ignatia.r+4} -> c8_refuse
== c8_linnet
@fx flash
@sfx magic
It hurts. Of course it hurts. And under the pain there's a great roaring YES, as if the mountain had leaned down to hear you.
You take your hand out. There's a single mark across the palm like a leaf's vein, glowing.
ignatia(shock): ...It's never answered an outsider.
-> c8_spring
== c8_bargain
@fx flash
@sfx magic
The fire goes blue, then white, then out. Every brazier in the arena goes out. In the dark, you hear the Queen of Embers let go of a breath.
ignatia(neutral): That's a much bigger vow than you know, girl. There are six of us who couldn't have made it.
-> c8_spring
== c8_honey
You set the jar on the edge of the brazier. The black wax softens. The smell that comes out is clover and rain and long grass, and the whole arena goes silent.
ignatia(sad): ...I had a mother. She used to bring me this. Before the war with your lot. I was four.
She takes the jar in both hands like something alive.
ignatia(tender): You have my consent. Don't tell anyone how I looked just now.
-> c8_spring
== c8_refuse
You could hear an ember fall. Torrin is staring at you as though you'd hit HIM with a branch.
ignatia(furious): Winterhold was WAR.
you(angry): It was a town. He told you so with his sword at your feet, and you sent him to hunt dogs.
For a long moment you're sure you're going to die here. Then Ignatia sits down, slowly, like a much older woman.
ignatia(neutral): Get out of my ring. I'll... consider it. Get out.
-> c8_spring
== c8_spring
@clear
@bg springs
@music passion
@amb water
@fx embers
@place The hot springs under the citadel
They give envoys the use of the springs. It's an honour. It's also the only place in the citadel nobody can overhear you.
@if f.scarred_hand
@show torrin tender
torrin(tender): Give me that hand.
He's brought salve and clean linen, and he kneels on the wet stone in front of you to use them. For such a large man he's absurdly gentle.
@else
@show torrin sad
He's sitting on the edge with his boots off and his feet in the water. He moves over to make room for you.
@end
@if f.vow=='refused'
torrin(cry): Nobody's ever said that to her. Nobody ever said it to ME. "It was a town." I've been waiting nineteen years to hear someone say it.
@end
torrin(sad): I'd have pulled you out, you know. If it went wrong. I'd worked out how. I'd have lost the arm.
? Steam curls between you. The mountain hums.
* Bring his scarred face down to yours. {torrin.a+12; torrin.x+16; f.kissed_torrin; auren.j+4; idris.j+2} -> c8_kiss
* "Why would you do that for me?" {torrin.t+10; torrin.a+8; torrin.x+6} -> c8_why
* Bump his shoulder. "You're a good friend, Torrin." {torrin.t+8; torrin.x-10; torrin.l+10; f.torrin_friend} -> c8_friend
== c8_kiss
@cg kiss_torrin
@sfx heartbeat
He goes to meet you halfway and stops there, a breath off, eyes open. Asking. You answer.
There's nothing careful about it after that. His hand is in your hair, and yours are on his shoulders, on old scars and new heat, and the water's lapping over the step and soaking you both to the knee and neither of you gives a damn.
torrin: Tell me to stop.
you: Don't you dare.
But he does stop, in the end, with his forehead on your shoulder, laughing unsteadily.
torrin: I want to do this properly. I never have. I want to bring you a, what do people bring? A goose?
@cg off
-> c8_end
== c8_why
torrin(blush): Because you'd have done it for me. Wouldn't you? You'd have been halfway in the fire before you'd thought about it.
torrin(tender): I've had people follow me. I've had people fear me. I don't believe I've ever had somebody on my side.
He tucks a wet strand of hair behind your ear and leaves his hand there, warm as a stone in the sun, and you turn your face into it.
-> c8_end
== c8_friend
It takes him a second. You watch it go in, and you watch him decide to be glad.
torrin(smile): Aye. I am, at that. There's worse things to be. I'll be the best one you ever had.
He means it. He'll keep meaning it, long after it would've been easier not to.
-> c8_end
== c8_end
@next Two roads lead on from the mountain: one up into the white, one down to the sea. There's only time for one before the moon turns.

@chapter 9|Snow and Salt|frost|Arc Three · Court Politics|Two Courts. Two roads. One truth they have both been keeping.
@bg camp
@music wonder
@amb fire
@fx motes
@wear travel
@place The crossroads camp
@show juniper neutral
juniper(neutral): North to the Frost, south to the Tides. Lady Celandine says she's sent letters to whichever one we skip. She says "you may as well have one competent friend."
? The road you don't take will be handled by letter. It won't be the same.
* North. To the Court of Frost. {f.road='frost'; c.Frost+1; soren.a+6; soren.t+4} -> c9_frost
* South. To the Court of Tides. {f.road='tides'; c.Tides+1; maris.a+8} -> c9_tides
== c9_frost
@clear
@bg frost pan
@music wonder
@amb wind
@fx snow
@wear frost
@sfx unlock
@place Winterlight, the Court of Frost
You've never understood silence before. This isn't the absence of noise. It's a presence, like someone standing in the room.
@show soren neutral
soren(neutral): There are four hundred of us left. There were eleven thousand. I know all of the four hundred by name. I used to know all of the others.
He's brought a coat for you, lined with white fur. He holds it out at arm's length so that you can put it on yourself.
@bg fhall
He shows you Winterlight as if it were a museum he's sorry about. The hall where nobody dances. The library where the ink has frozen. And the garden.
@bg frost zoom
@music sorrow
Three figures of clear ice, in the snow. A laughing woman. A man with his hand out. A girl of perhaps twenty with a book.
soren(sad): Isaura. Corin. Wynn. I was sure each time. Each time, I thought: this isn't love, it's only fondness, I'm safe.
soren(cry): It's such a stupid way to find out.
There's fresh jasmine at all their feet.
? He's standing with his gloves clasped behind him like a prisoner.
* "Tell me about them. What did Wynn like?" {soren.a+14; soren.t+12; p.heart+1; f.soren_garden} -> c9_fr_tell
* "And who did you betray, to earn this?" {soren.t+8; soren.r+10; f.lore+1; f.soren_truth; p.fire+1} -> c9_fr_truth
* Take off your glove. Hold out your hand. {soren.x+16; soren.a+8; p.heart+1; f.soren_hand} -> c9_fr_hand
== c9_fr_tell
Nobody has asked him that. You can tell because he starts to answer and has to stop and begin again.
soren(tender): Puns. Truly dreadful ones. She used to leave them in my council papers.
He talks until the light goes. By the end of it he's laughing, with tears freezing on his lashes, and you're holding his sleeve.
-> c9_fr_end
== c9_fr_truth
soren(neutral): Her name was Thessaly. She was my queen, and she was my friend, and I was to marry her. It was a treaty. She was in love with someone else, and I was the only one she told.
soren(sad): He was human. There was a child. And I was young, and frightened for the realm, and I told the wrong person. I opened a door for them. I thought they'd only talk to her.
> Thessaly. A human. A child.
-> c9_fr_end
== c9_fr_hand
soren(afraid): Don't.
you(tender): You said a kiss. You said love. You didn't say a hand.
He looks at it for so long that snow begins to gather in your palm. Then, one finger at a time, he takes off his glove.
His hand is cold and dry and shaking. He holds yours as if it were the last warm thing in the world. Nothing happens. Nothing happens at all, and he bends over it and weeps without making a sound.
-> c9_fr_end
== c9_fr_end
@bg fchamber
@amb fire
@music romance
@place That night, by the blue fire
soren(tender): You have the Frost's consent. You had it before you came. I wanted you to see it before you decided whether you wanted it.
you(smile): I want it.
soren(blush): I meant the... yes. The consent. Of course.
He reads aloud to you from a very bad romance. He does all the voices. When you fall asleep in the chair, he moves the fire closer rather than waking you.
@set soren.x+8
In the morning there's one more thing: an old mural behind the ice in the great hall. A crowned woman giving a baby to a man with a billhook.
> A billhook. A hedge-cutter's billhook.
@set f.lore+1; f.saw_mural
-> c9_both
== c9_tides
@clear
@bg ship pan
@music wonder
@amb water
@place The Tide-Queen's flagship
You throw up twice before breakfast. The Tide-Queen considers this very funny and holds your hair.
@show maris joy
maris(joy): There she is! Now you're baptised. Come up into the wind. It's better if you look at something that isn't moving.
you(sad): Everything's moving.
maris(smile): Yes. That's what I like about it.
@if f.fought_linnet || f.blessed_linnet || f.stalled_linnet
You think of Linnet, with her tar and her apples and her letter. She'd have run up the rigging by now. You hold on to the rail until it stops hurting.
@end
@bg tides
@fx bubbles
@wear tide
@sfx unlock
@place Thalorne, beneath the sea
The city's under a dome of held breath. Whales go over like clouds.
maris(neutral): I'll be blunt. The Tides had no part in your sister's sleep. But we've profited by the quiet, and I'm not proud of it. So here's a thing I know, freely given. Look.
It's a wreck, cradled in coral. A human ship, three hundred years old. And painted across her stern is a woman in a crown with a baby in her arms.
maris(sad): My grandmother was paid to sink her. She couldn't do it. She put the child ashore instead, at the edge of the thorns, with a man who cut hedges. And she told no one but the sea.
@set f.lore+1; f.saw_mural
? You put your hand against the painted face.
* "Why are you telling me this?" {maris.t+12; c.Tides+1; p.guile+1}
* "Your grandmother was braver than six kings." {maris.a+14; c.Tides+2; p.heart+1}
* "You should have told me at the Concord." {maris.r+12; c.Tides+1; p.fire+1}
maris(tender): Because you have her chin, my dear. I've been staring at that painting since I was a girl. I knew you the moment you came down the stairs.
@hide maris
@show idris neutral
@if f.visited=='idris' || f.danced=='idris'
There's a shadow by the pillar that wasn't there before. You're getting used to that.
@else
A shadow by the pillar unfolds, and turns out to have a king in it.
@end
idris(neutral): I had business with the Tides. That's a lie. I heard you'd been sick on a queen, and I wanted to hear about it in person.
idris(sad): ...You've seen the ship, then.
you(suspicious): You knew.
idris(neutral): I know most things. I was going to tell you. I was looking for a way to do it that wouldn't end with you looking at me exactly like that.
@set idris.t-4; idris.a+8; idris.x+6; f.idris_knew
He walks you back along the glass road under the whales. He offers you his arm and looks astonished when you take it.
-> c9_both
== c9_both
@clear
@bg camp
@music suspense
@amb night
@fx motes
@wear travel
@place The road, that night
So. A High Queen loved a mortal. A child was carried through the thorns to a man with a billhook. And you've never once been scratched.
you(shock): She's my grandmother. My great-great... however many. The thing in the Briar. She's FAMILY.
@show osric tender
You hadn't heard him come up to the fire. Osric is in his travelling cloak, with ink on his cuffs and two cups of something hot.
osric(tender): I wondered when you'd get there. Drink that. It's a hard thing to learn beside a road.
? He came a long way in the dark to be here.
* Tell him everything you've learned. {f.told_osric; osric.t+10; p.heart+1}
* "What are you doing out here, Osric?" {f.suspect_osric; p.guile+1; osric.t-6}
* Drink. Say you're tired. {p.guile+0; f.careful_osric}
@if f.told_osric
He listens to it all. He asks two small questions. They're very good ones. "Thank you," he says at the end, and he sounds as though you'd handed him a cup of water in a desert.
@end
@if f.suspect_osric
osric(smile): Bringing you the Veiled Regent's reply. She'll see you. She has never seen anyone. I thought it shouldn't be sent by crow.
It's a perfect answer. It takes you until dawn to notice that he'd had it ready.
@end
@if f.careful_osric
osric(tender): Of course. Sleep. The Veiled Regent will see you tomorrow. Imagine that. She's never seen anyone.
@end
@next Tomorrow, the city that isn't there. The ruler nobody has met. And a lullaby you haven't heard since you were twelve.

@chapter 10|The City of Veils|veils|Arc Three · Court Politics|In the Court of Veils nothing is what it seems, except for the things you most want to be false.
@bg veils pan
@music wonder
@amb night
@fx motes
@wear veil
@sfx unlock
@place The Court of Veils
You find the city by giving up looking for it.
It unrolls out of the mist, all lamps and lilac towers, some of them the right way up. A paper bird lands on your wrist and unfolds into a sentence: "Walk only where you're afraid to."
@show juniper afraid
juniper(afraid): I don't like it. That lamp post just winked at me. My lady, I can't feel my own flowers.
@hide juniper
You turn to answer her, and she isn't there. Nobody's there. The street is a corridor, and the corridor's a bed of cloud, and somebody has hold of your hand.
@bg dream
@music passion
@fx dream
@place A dream you didn't ask for
@show top tender
It's {top}. It's {top} without any armour at all. No crown, no jokes, no title.
top(tender): You always wake up at this part. Stay.
> It's an illusion. It's what the city thinks I want. The awful thing is that it's right.
@if top=='auren'
top(cry): In this one, I told you everything the first night, and you stayed anyway.
@end
@if top=='idris'
top(closed): In this one, I sleep. That's all. You're reading, and it's raining, and I sleep.
@end
@if top=='torrin'
top(tender): In this one, there's a house. I built it badly. The door sticks. You kick it every morning.
@end
@if top=='soren'
top(tender): In this one, my hands are warm.
@end
? He bends his head. His mouth is an inch from yours, and it isn't real.
* Let yourself have it. Just this once. {top.x+12; p.heart+1; f.dream_kiss} -> c10_have
* "The real one would never say it so easily." {p.guile+1; top.r+5; oriel.r+10; f.lore+1} -> c10_see
* Push through him, toward the fear. {p.fire+1; oriel.r+8} -> c10_push
== c10_have
@sfx heartbeat
It's exactly what you thought it would be. That's how you know. Real things surprise you.
You open your eyes, and your arms are empty, and you're standing in front of a door. You're blushing so hard that you can feel it in your ears.
-> c10_door
== c10_see
The dream smiles at you, rueful and proud, and it isn't his smile. It's someone else's. Someone you used to know.
"Good girl," it says, and it folds up like a letter.
-> c10_door
== c10_push
He breaks like mist. Behind him is every bad thing you own. Linnet's hand going slack. An empty grave. A twelve-year-old holding a billhook too big for her. You walk through them all, and at the end of it there's a door.
-> c10_door
== c10_door
@clear
@bg veils zoom
@music suspense
@fx none
@place The Regent's tower
@show oriel neutral
The Veiled Regent stands with her back to you, looking out over her city. Hooded. Masked. Her hands are clasped very tightly.
oriel(neutral): You shouldn't have come. I've spent twelve years making sure you wouldn't.
Her voice has been magicked to sound like nobody's. But there's a loom in the corner, with a single vast cloth on it that's fraying as you watch. And under her breath, not knowing she's doing it, she's humming.
> "Sleep, my thorn, and sleep, my rose..."
? The floor seems a long way down.
* Finish the verse. "...and wake for no one but the one who knows." {f.lore+1; oriel.a+10; p.heart+1} -> c10_verse
* "Take off the mask." {p.fire+1; oriel.r+10} -> c10_mask
* "...Mama?" {oriel.a+15; p.heart+2} -> c10_mama
== c10_verse
Her shoulders go rigid. When you get to "ysmay," she puts a hand flat against the glass, as though the tower had moved.
-> c10_reveal
== c10_mask
oriel(sad): If I do that, my love, I shan't be able to be brave any more.
My love. Nobody's called you that in twelve years.
-> c10_reveal
== c10_mama
It comes out as small as it did the last time you said it.
-> c10_reveal
== c10_reveal
@sfx reveal
@fx flash
@cg mother
@music sorrow
The mask breaks. She has more grey than she did. She has the same crease between her eyes that you see in every mirror.
oriel: Look at you. Oh, look at you. You got so tall. I missed all of it.
She tells it quickly, like somebody pulling out a splinter. The Briar had begun to call for its own blood. For you. For Linnet. She came through to stop it, and found a dying Regent and an empty mask, and she learned to weave.
oriel: That cloth. It's a veil, over two little girls in Hollowmere, so she couldn't find you. I've not slept more than an hour at a time in twelve years. And last month it tore, and I felt Linnet go.
? Twelve years are standing between you like a third person.
* Go to her. {oriel.a+20; f.forgave_mother; p.heart+1; c.Veils+2} -> c10_hug
* "You could have written. You could have sent ONE WORD." {oriel.t+10; p.fire+1; c.Veils+1; f.angry_mother} -> c10_anger
== c10_hug
You cross the room. She smells of wool and lavender. She is shorter than you are. You both hold on until the paper birds come in to see what the noise is.
-> c10_truth
== c10_anger
oriel: Yes. I could. And she would've followed the word straight to your bed. I chose you alive and hating me. I'd do it again. I'm so sorry. I'd do it again.
You're so angry that you can't see. She doesn't ask you to stop. At some point you find that you're being angry into her shoulder.
-> c10_truth
== c10_truth
@cg off
@show oriel determined
@ex oriel sad
oriel(determined): Now listen. You've been told she's a monster. She was a queen who wanted to open the hedge. Trade. Marry. Share the magic. The six Courts buried her alive for it, and they've used her pain to hold up the wall ever since.
oriel(afraid): But three hundred years of that... she isn't only a wronged woman any more. She wants the world unmade. The sleepers are her voice. When she has enough of them, she'll get up.
you(shock): How many is enough?
oriel(sad): One more. One of her own blood. Asleep, or willing.
@set f.knows_plan
@if !f.ring
She takes something from a chain around her neck. It's a ring with a dark red stone, the twin of the one you left in the box at home.
@else
She sees the ring on your hand and touches it. "You brought it. Good girl. It was hers. It's the only thing of hers they never found."
@end
@if !f.ring
@give ring|The Red Ring|It was Thessaly's. It is always warm. Inside the band is one worn word.
@set f.ring
@end
oriel(tender): There's a temple under the roots of the world. It's where they did it. If there's a way to end this that isn't murder, it's written there.
@next You came to this country for one lost Ashby. You've found two. And something under the ground has begun to say your name.
`);
