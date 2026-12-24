/* Optional evenings. Nothing here changes the main story: rewards are closeness (.s), keepsakes and gifts. */
STORY.push(String.raw`
== q_linen
@bg chamber
@amb night
@music wonder
@fx motes
@place Blossom palace, long past midnight
@show juniper afraid
juniper(afraid): There's a door in the linen room, my lady. It isn't on any of the lists. It's breathing.
You go to look, because of course you do. Behind the winter sheets there's a door no higher than your hip, and the wood is warm.
? The latch has teeth.
* Offer it a drop of blood. {p.fire+0; juniper.s+6} -> q_linen_blood
* Knock, and say please. {juniper.s+9} -> q_linen_ask
== q_linen_blood
It takes the drop as delicately as a cat takes cream. Then it licks the cut closed. You decide not to think about that.
-> q_linen_in
== q_linen_ask
juniper(shock): Nobody says please to a door!
The latch considers you. It draws in its teeth, one at a time, and lets go.
-> q_linen_in
== q_linen_in
@fx flash
Inside there are gowns. Dozens of them, black and dark red, hung in rows like sleeping bats. Every one has a crown of thorns stitched over the heart.
juniper(sad): That's nobody's Court. There are six. I've ironed for all six.
You count the pegs. There are seven rows, and the seventh isn't dusty at all.
On the floor sits a silver box of candied apricots, tied with a gold ribbon. The card says, in a careful hand: "For the night I'm brave."
juniper(smile): That's the prince's writing. He used to hide in here when he was small. Will you give it back to him, or will you make him ask for it?
@give rose|Apricots for a Brave Night|A silver box tied in gold ribbon. Auren hid it, years ago. He'd know it at once.
@sidend linen|The Door in the Linen Room

== q_earring
@bg blossom
@amb night
@music court
@place The queen's terrace
@show celandine smirk
celandine(smirk): You climb hedges for a living. How are you at climbing into bedrooms?
you(suspicious): Whose?
celandine: A certain ambassador's. He has my earring. I left it there as an insult, and he's taken it as a compliment.
? She holds out a hairpin and a very small smile.
* Go in through the window. {celandine.s+9} -> q_ear_window
* Walk in by the front door, as if you owned it. {celandine.s+9} -> q_ear_door
== q_ear_window
The ivy knows you. It hands you up from vine to vine like a debutante, and it only pinches once.
-> q_ear_in
== q_ear_door
You tell the footman that you're expected. You say it the way Ilvane says things, and he opens the door before he's worked out why he's sweating.
-> q_ear_in
== q_ear_in
@bg dchamber
@fx dark
The ambassador snores. The earring's on his pillow. Beside it is a slim black book with a lock, and the lock is whispering names. One of them is yours.
You take both. You're a thief now. It's a much better feeling than anyone warned you.
@fx none
@bg blossom
@show celandine tender
celandine(tender): You took the BOOK? Oh, I could kiss you. I won't. I'd enjoy it, and then I'd have to be nice to you.
celandine: Keep it. There's a king with ink on his cuffs who's been hunting that for a century. Make him beg a little. He begs beautifully, I'm told.
@give book|The Book That Whispers|Locked, black, and full of other people's secrets. Idris has wanted it for a hundred years.
@sidend earring|Celandine's Earring

== q_fountain
@bg garden
@amb water
@music wonder
@fx petals
@place The fountain that doesn't lie
Everyone in the palace walks around this fountain, never past it. You find out why when you look in.
It doesn't show your face. It shows what you want.
? The water is already moving.
* Look. {f.side_looked} -> q_fo_look
* Close your eyes and put your hand in instead. {f.side_touched} -> q_fo_touch
== q_fo_look
@fx dark
A dark room. A hand at the back of your neck, not gentle, not cruel. A mouth beside your ear, saying a word you can't quite hear. And you, laughing, with your head tipped back, in no danger that you hadn't asked for.
> Well. That's embarrassing. It's also extremely well lit.
-> q_fo_after
== q_fo_touch
@fx dark
Something under the water laces its fingers through yours. It's warm. It turns your hand over, and it draws one slow line down the middle of your palm, and every hair on your body stands up.
> I'm not going to tell anyone about this. I may come back on Thursday.
-> q_fo_after
== q_fo_after
@fx none
@show juniper blush
juniper(joy): Did you look? Lady Celandine looked once. She had to sit down.
At the bottom, among the coins, there are seven stone stools around the drowned base. Six have names cut into them. The seventh name's been scratched out with something like fingernails.
@give glass|A Coin from the Fountain|You don't remember picking it up. It shows a different face each time you turn it.
@sidend fountain|The Fountain That Doesn't Lie

== q_kiln
@bg ember
@amb fire
@music battle
@fx embers
@place The Oath Kiln
In the Embers they write their promises on clay, and they fire them. When an oath is broken, its tile breaks too. This morning one was found in two pieces, and nobody will say whose it was.
@show ignatia smirk
ignatia(smirk): You have clever hands, hedge-cutter. Find me my liar. I'll only frighten him a little.
? Three captains are standing by the kiln. All of them swear on their mothers.
* Watch their hands. {ignatia.s+8} -> q_ki_hands
* Say, "The kiln told me already." {ignatia.s+8} -> q_ki_bluff
== q_ki_hands
Two of them have soot on their fingers. The third has washed. Nobody washes, here, unless there's something to wash off.
-> q_ki_man
== q_ki_bluff
Two of them look at the kiln. The third looks at the door.
-> q_ki_man
== q_ki_man
He goes down on his knees before you've finished pointing. He'd sworn never to love anyone but his wife. She's been dead for nine years. There's a baker.
? Ignatia is looking at you, not at him. It's your find.
* "That isn't a broken oath. It's a finished one." {ignatia.s+6} -> q_ki_mercy
* "Make him say it out loud. To the baker." {ignatia.s+6} -> q_ki_loud
== q_ki_mercy
ignatia(tender): Hm. I may have that cut over the door.
-> q_ki_end
== q_ki_loud
ignatia(joy): Oh, that's MUCH crueller than what I had planned. Do it. I'm coming to watch.
-> q_ki_end
== q_ki_end
She pays you with something from her own shelf: a goose, carved out of dark wood, with a deeply unimpressed face. It was whittled by a boy in her barracks a long time ago. There's a T under the foot.
@give rose|The Unimpressed Goose|Carved by a lonely boy with a knife too big for him. Torrin thinks it burned.
@sidend kiln|The Oath Kiln

== q_lamp
@bg camp
@amb night
@music suspense
@fx snow
@place Beyond the last tent
There's a lamp out in the dark where no lamp should be. It moves when you move. When you stop, it waits for you.
? Everybody sensible is asleep.
* Follow it. {f.side_brave} -> q_la_go
* Call out, "If you're going to eat me, be quick, I've got an early start." {f.side_brave} -> q_la_call
== q_la_go
You follow it over the frozen field, past the last of the firelight, and the snow closes your footprints behind you.
-> q_la_in
== q_la_call
The lamp bobs. You could swear that it's laughing.
-> q_la_in
== q_la_in
@bg fchamber
@fx dark
It leads you to a way-house with its door iced open. Inside, a table is laid for two. The candles are still wet. Nobody's been here for a hundred years, and they've only just left.
There's a letter under one plate. "My love, I can't come in. If I touch you, you'll freeze. I'll sit outside with the lamp until you sleep. I'll do it every night. It's enough. It will have to be."
> He never went in. He sat out there in the snow and burned for her, and he never once went in.
Beside the letter is a pair of white mittens, knitted by someone who'd never knitted before and was too stubborn to stop.
When you step outside, the lamp's gone out. You think, somehow, that it isn't sad any more.
@fx none
@give knife|The Stubborn Mittens|Made for hands that were afraid to touch. You know somebody who never takes off his gloves.
@sidend lamp|The Lamp in the Snow

== q_letter
@bg library
@amb fire
@music hearth
@fx motes
@place A quiet corner, two days before the war
The crow has jam on its foot. That's how you know who the letter's from.
You can hear her voice in it. "Dear idiot. The hedge is at my kitchen window. I've hung washing on it. Your father's well. He's drawn a map of you."
"Everyone says you've taken up with faeries. I want it known that I require details. I want height, hair, and whether they bite. Your loving friend, Hettie."
? There's room at the bottom for an answer.
* "Tall. Too much hair. Yes, and I asked." {hettie.s+10} -> q_le_bold
* "I'm frightened, Hettie. Tell me about the washing." {hettie.s+10} -> q_le_true
== q_le_bold
The crow reads it over your shoulder and makes a noise like a scandalised aunt.
-> q_le_end
== q_le_true
You write until the candle's down to its ankles. It's four pages, mostly about sheets. You feel better than you have in a month.
-> q_le_end
== q_le_end
You fold your father's map of you and put it inside your shirt. He's got the nose wrong. He's drawn in every thorn, though, and beside each one, in tiny letters, he's written "hers".
@give map|Father's Map of You|He's labelled all the thorns.
@sidend letter|A Crow with Jam on Its Foot

== d_auren1
@bg blossom
@amb night
@music romance
@fx petals
@place The orchard, where he isn't supposed to be
@show auren smirk
auren(smirk): I've got an hour before anybody notices I'm not where they put me. I'd like to spend it being a terrible influence.
He's stolen a bottle and one glass. He says he forgot the second. He's a very bad liar when he's happy.
? He holds the glass to your mouth himself.
* Drink, and don't look away from him. {auren.s+12} -> da1_drink
* Take his wrist, and turn the glass round to where he drank. {auren.s+14} -> da1_turn
== da1_drink
A drop gets away from you. He catches it with his thumb at the corner of your mouth, and then he seems to forget what thumbs are for.
-> da1_after
== da1_turn
auren(blush): That's... You did that on purpose.
you(smirk): I do most things on purpose.
-> da1_after
== da1_after
auren(tender): Do you know what they taught me? Smile. Bow. Never want anything where people can see. And then you walked in with half a hedge in your hair, and I wanted so loudly that I was sure the whole court could hear it.
His hand's flat on the tree beside your head. The bark under it is putting out flowers. He hasn't noticed.
auren: Tell me to go back inside.
? The petals are coming down very fast.
* "Go back inside, Your Highness." Say it with your fingers in his collar. {auren.s+10} -> da1_end
* "No." {auren.s+10} -> da1_end
== da1_end
He laughs against your throat, low and helpless, and he stays exactly where he is. By the time someone calls his name from the terrace, there isn't a bare branch in the orchard.
@sidend date_auren1|An Hour in the Orchard

== d_idris1
@bg dusk
@amb night
@music romance
@fx stars
@place A balcony with no stairs
@show idris smirk
idris(smirk): Three questions each. The truth, or a forfeit. I should warn you, I've never lost.
you(suspicious): Have you ever played with anyone who was allowed to win?
idris(neutral): You begin.
? You've got the King of Dusk to yourself, and he's promised not to lie.
* "What did you think, the first time you saw me?" {idris.s+12} -> di1_first
* "What's the forfeit?" {idris.s+14} -> di1_forfeit
== di1_first
idris(blush): That you were going to be the ruin of me. And that I'd better cancel my appointments.
-> di1_after
== di1_forfeit
idris(tender): I haven't decided. I was hoping that you'd be reckless enough to find out.
-> di1_after
== di1_after
His shadow has crossed the floor without him. It's winding round your ankle like smoke, cool and slow. It stops at your knee, and waits.
idris(shock): I didn't tell it to do that. It has opinions. Say the word and I'll call it off.
? It really is waiting. So is he.
* Say nothing at all. Smile. {idris.s+12} -> di1_smile
* "Tell it to use its manners. You, on the other hand..." {idris.s+12} -> di1_smile
== di1_smile
He puts down his wine with enormous care, like a man defusing something. Then he comes round the table.
idris: Last question. May I?
It turns out that he loses very gracefully. He loses twice more before the moon goes down.
@sidend date_idris1|Three Questions

== d_torrin1
@bg arena
@amb night
@music romance
@fx embers
@place The ring, after everyone's gone to bed
@show torrin smirk
torrin(smirk): Show me how you hold a knife. Go on. I need cheering up.
He walks round behind you. He's as warm as a bread oven. He moves your elbow with two fingers, and then he doesn't move the fingers.
torrin(suspicious): Breathe. You're holding your breath.
? So is he.
* Hook his ankle and put him on his back. {torrin.s+14} -> dt1_floor
* Lean back until there isn't any space left. {torrin.s+14} -> dt1_lean
== dt1_floor
@fx shake
He goes down like a tree. You land on top of him, with your knee on his chest and the knife at his throat, and he looks up at you as if somebody had lit all the lamps.
torrin(joy): Again.
-> dt1_after
== dt1_lean
He makes a sound like a man who's been hit somewhere soft.
torrin(blush): That's not in the drill.
-> dt1_after
== dt1_after
torrin(tender): People are careful round me. They see the scar, and the size of me. You came at me with a stick, the day we met. I think about it more than I should.
? The knife's still in your hand. His pulse is going hard against the flat of it.
* Trace the scar with the tip, very lightly. {torrin.s+12} -> dt1_end
* Drop it in the sand. Use your mouth instead. {torrin.s+12} -> dt1_end
== dt1_end
torrin: You'll be the death of me, hedge-cutter.
you(smirk): Is that a complaint?
It isn't. He makes that very clear, and then he makes it clear again, and in the morning there's sand in absolutely everything.
@sidend date_torrin1|Holding a Knife

== d_soren1
@bg frost
@amb wind
@music romance
@fx snow
@place The highest window
@show soren neutral
soren(neutral): I was told that one brings flowers. These are frost. They'll be gone if you breathe on them. I didn't think it through.
? They're perfect. Every petal has veins.
* Breathe on one, slowly, and watch him watch you. {soren.s+14} -> ds1_breathe
* "Then I'll have to hold my breath. Come here and help." {soren.s+14} -> ds1_help
== ds1_breathe
It runs down over your fingers like a tear. His eyes follow the drop all the way to your wrist, and he goes very still, the way a wolf does.
-> ds1_after
== ds1_help
soren(blush): I don't believe that's how breathing works.
He comes, though. He stands so close that your breath is making clouds on his collar.
-> ds1_after
== ds1_after
soren(tender): I'm not a gentle man. I've only had practice at being a careful one. There are things I would like, and I have a list. It's quite a long one. I've been putting off reading it.
? His gloves creak. He's gripping the sill.
* "Read me the first line." {soren.s+14} -> ds1_line
* Take hold of one gloved finger, and pull. Just an inch. {soren.s+14} -> ds1_glove
== ds1_line
He bends and says it in your ear. It's eleven words long. You have to sit down on the window seat.
-> ds1_end
== ds1_glove
soren(shock): Don't stop there. That is... Do stop there. Please. No, I meant the first one.
-> ds1_end
== ds1_end
He doesn't take the gloves off. Not tonight. But he kisses the inside of your wrist through the leather, once, with his eyes open, and all down the glass behind him the frost cracks.
@sidend date_soren1|The First Line of the List

== d_auren2
@bg garden
@amb night
@music passion
@fx petals
@place The gate he swore he'd never open
@show auren tender
auren(tender): I'm done with being good where people can see me. I thought I'd be bad where you can.
He's got a ribbon in his hand, the gold one off his own collar. He holds it out to you across both palms, like a surrender.
auren(blush): You choose what it's for. You say stop, and it's a ribbon again.
? It's a very long ribbon.
* Tie his wrists with it. "No princes tonight. Just you." {auren.s+20} -> da2_tie
* Put it over your own eyes. "Surprise me." {auren.s+20} -> da2_blind
== da2_tie
He watches you make the knot. His mouth's open a little. All that court polish comes off him at once, like a coat falling on the floor.
auren: Is it wrong that I've never felt so free?
-> da2_end
== da2_blind
The dark smells of roses. For a moment there's nothing at all. Then there's his breath, just behind your ear, and a voice you've never heard him use in daylight.
auren: Hold still, you wicked thing. I've waited all my life to be thorough.
-> da2_end
== da2_end
@fx dark
@if auren.x>=20
You kiss him as if there were a war on. There is. The gate swings shut on its own, and every rose in the wall turns round to give you some privacy.
@else
You sit with your backs against the warm wall, tied together by one gold ribbon, and you tell each other the worst things you've ever wanted, until it's nearly light.
@end
@sidend date_auren2|The Gold Ribbon

== d_idris2
@bg dchamber
@amb fire
@music passion
@fx stars
@place His rooms, with the door locked
@show idris tender
idris(tender): I've written you a contract. It's customary. I'm told that I am a monster about the small print.
It's one line long. "I, Idris, King of Dusk, belong to the bearer, to be used as she sees fit."
? There's a pen. He's already signed it in something that isn't ink.
* Sign. Then make him read it aloud, on his knees. {idris.s+20} -> di2_knees
* Cross out "belong to". Write in "belongs with". {idris.s+20} -> di2_with
== di2_knees
He does it without a flicker. It's the voice that gives him away. By the last word there's hardly any of it left.
idris: Is Her Majesty satisfied?
you(smirk): Not even slightly. Stay there.
-> di2_end
== di2_with
idris(cry): You've ruined it. It was a perfectly good piece of villainy, and you've put your HEART in it.
He kisses the wet ink. It leaves your handwriting on his mouth.
-> di2_end
== di2_end
@fx dark
@if idris.x>=20
The candles go out one at a time, starting with the furthest, as if someone were walking towards you. The last thing you see is his smile. The rest you'll have to remember with your hands.
@else
He reads to you until the candles are gone, with his head in your lap and one hand closed round your ankle, like a man who has finally stopped counting the doors.
@end
@sidend date_idris2|The Small Print

== d_torrin2
@bg tent
@amb fire
@music passion
@fx embers
@place His tent, in the rain
@show torrin blush
torrin(blush): I had a speech. I've been marching up and down in here saying it to a boot.
? The rain is very loud. Nobody could hear anything.
* "Tell it to me. Take your shirt off first, so I can concentrate." {torrin.s+20} -> dt2_shirt
* "Then don't talk." {torrin.s+20} -> dt2_quiet
== dt2_shirt
torrin(joy): That'll help you concentrate, will it?
you(smirk): Enormously.
He gets as far as "Ever since the hound", and then you put your cold hands on his ribs, and the rest of the speech is mostly swearing.
-> dt2_end
== dt2_quiet
He crosses the tent in two steps. He stops himself with a hand on the pole over your head, and the whole roof shakes water down on the pair of you.
torrin(tender): I'll want to leave a mark. Somewhere only I'd know. Say no, and I'll go and stand out in the rain till I've stopped thinking it.
You don't say no. You show him where.
-> dt2_end
== dt2_end
@fx dark
@if torrin.x>=20
He puts out the lamp with his fingers. In the dark he's all heat and patience, and he laughs, once, quite low, when he finds out that you bite.
@else
You fall asleep in the middle of an argument about geese, with his coat over you both and his arm across the door side, where the danger would come from.
@end
@sidend date_torrin2|The Speech to the Boot

== d_soren2
@bg fchamber
@amb fire
@music passion
@fx snow
@place Behind the last locked door
@show soren tender
soren(tender): You asked me to read you the list. I've brought it. I have made some additions.
He really has. It's numbered. There are footnotes.
? He hands it to you, and folds his hands behind his back, like a man awaiting sentence.
* "Start at the end." {soren.s+20} -> ds2_last
* Strike out number four. Write in something worse. {soren.s+20} -> ds2_four
== ds2_last
soren(blush): The last one only says "stay until morning". I thought that it was the most indecent.
-> ds2_end
== ds2_four
He reads what you've written. He reads it again. The water in the jug freezes solid, and then it starts to steam.
soren(smile): I'd no idea that you could spell that.
-> ds2_end
== ds2_end
@fx dark
@if soren.x>=20
He's very thorough. He's thorough the way winter is, which begins with one flake on your bare shoulder, and doesn't stop until it's covered everything. Some time before dawn he says your name like a man coming in from the cold.
@else
You read it together by one candle, and you laugh until you ache. When he falls asleep it's in the middle of footnote nine, with his face against your neck. He's hardly cold at all.
@end
@sidend date_soren2|Footnote Nine
`);
