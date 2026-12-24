STORY.push(String.raw`
@chapter 11|Under the Roots of the World|temple|Arc Four · The Ancient Threat|Beneath all six Courts there is a door. Everyone knows where it is. No one will say so.
@bg temple pan
@music suspense
@amb forest
@fx motes
@wear travel
@place The Temple of the First Root
There are no birds here. Juniper notices it first, and then nobody can stop noticing it.
@show celandine neutral
celandine(neutral): I'd like it recorded that I'm here because my dowry was invested in this expedition, and not because I was worried about any of you.
juniper(smile): She packed your gloves, my lady. I saw her.
celandine(angry): They were CLASHING with the SADDLE.
@hide celandine
@show top determined
top(determined): Stay where I can see you. Please. That isn't an order. It's more of a prayer.
@hide top
The door has no handle. There's a carving in the arch: a woman, a rose, and a line of old letters worn soft as soap.
? You run your fingers along it.
* Let your blood read it. Press your thumb to the thorn. {p.fire+1; f.lore+1; f.blood_door}
* Compare it to Mother's notebook. [f.read_notes] {p.guile+1; f.lore+1; f.know_words}
* Knock. It seems only polite. {p.heart+1; thessaly.a+6}
@if f.know_words
"HERE WE PUT OUR SISTER," you read slowly, "AND HERE WE PUT OUR SHAME. LET NO ONE SAY HER NAME ALOUD, FOR IT IS THE KEY."
@set f.name_is_key
@end
@if f.blood_door
One bead of red. The letters drink it and shine. You see, for a heartbeat, six people in crowns walking in here with a seventh. She's laughing. She thinks it's a birthday surprise.
@end
@cg temple
@sfx door
@music villain
The door opens on a stair that goes down for a very long time.
@cg off
@bg roots
@amb dungeon
@fx embers
@place The place where they put her
At the bottom there's a heart.
It's as big as a house. It hangs in a net of roots, and it's beating, slowly, once for every ten of yours. All around it, in cradles of thorn like seeds in a pod, are the sleepers. Hundreds of them. Their lips are moving.
anon: Hello, little ash.
@sfx reveal
@fx flash
@cg thessaly
She steps out of the wood as if it were a curtain. She's beautiful in the way that a flood is beautiful.
thessaly: You kept me company on the road. And you brought me my ring. What good manners. They didn't teach you those upstairs.
@if f.kind_voice
thessaly: You told me about the snow. I've thought about it every hour since.
@end
? She waits for you to speak. She's had practice at waiting.
* "I'm sorry for what they did to you." {thessaly.a+15; thessaly.t+8; p.heart+1; f.pitied_her} -> c11_pity
* "Give me back my sister." {thessaly.r+10; p.fire+1} -> c11_demand
* "What's your real name? Not the one in the histories." {thessaly.t+12; f.lore+1; p.guile+1; f.asked_name} -> c11_name
== c11_pity
For a moment she looks simply young. She looks like someone who'd dressed up for a party.
thessaly: ...Do you know, you're the first.
Then the heart beats, and whatever had come to the window goes away again.
-> c11_offer
== c11_demand
thessaly: Which one? You have so many. The one upstairs who sleeps, and the one inside you who does.
-> c11_offer
== c11_name
thessaly: I had one that only he used. He couldn't say the long one. He'd the most dreadful accent.
She touches her own mouth. "I've lost it. Isn't that strange? I've got every scream they ever gave me, and I can't find that."
> Ysmay, ysmay. A sound my mother made. A word she said meant nothing.
@set f.truename_hint
-> c11_offer
== c11_offer
thessaly: I'll make it easy. I need one more, and I want you. Lie down here. Willingly. And I'll wake every one of them. Linnet will catch her ship. Your father will remember what day it is.
thessaly: And then I'll stand up, and I'll go upstairs, and I'll take their eternal spring and their clever libraries and their mountains, and I'll make it so that none of it ever was.
you: There are people in those Courts. Children. Pastry cooks.
thessaly: There were in mine.
? Every sleeper in the dark has turned to face you.
* "No. I'll find another way." {p.heart+1; thessaly.r+6}
* "I'll think about it." {p.guile+1; f.stalled_her; thessaly.t+4}
* Go for the heart with whatever's in your hand. {p.fire+1; f.struck_heart; thessaly.a-10}
@if f.struck_heart
The blow lands. The whole chamber screams, and four hundred mouths scream with it. One of the voices is Linnet's. You stagger back, sick. You can't hurt her without hurting them.
@set f.knows_link
@end
@sfx thorns
@fx shake
@cg off
@bg roots zoom
@music battle
thessaly: Then perhaps you need a better reason.
The roots come down like a portcullis. You hear Juniper shriek. You hear Celandine say a word you wouldn't have thought she knew. And then the floor is gone, and you're falling, and the last thing you see is two hands, one green and one white, reaching out of two different walls.
@set f.captured
@next She has taken two of the people you love, or were about to. Between you and them there are three doors.

@chapter 12|The Trials of Thorn|roots|Arc Four · The Ancient Threat|Three doors. Each one opens for the truth. None of them is kind about it.
@bg roots
@music villain
@amb dungeon
@fx motes
@wear travel
@place The first door: Thirst
There's a cup on a stone. There are words in the stone: SAY WHAT YOU WANT. NOT WHAT YOU OUGHT TO.
> I want to save Linnet.
The door doesn't move. True, it seems to say. But not what I asked.
? What do you want, {name}? You, and nobody else?
* "I want someone to look after ME, for once." {p.heart+1; f.want='care'}
* "I want to be powerful. I want them to be afraid to touch us." {p.fire+1; f.want='power'}
* "I don't want to go home." {p.guile+1; f.want='stay'; f.lore+0}
It costs you something to say it. You didn't know it was true until it was out.
@sfx door
The door opens.
@bg dream
@music passion
@fx dream
@place The second door: Mirror
A room made of still water. {top} is standing on the other side of it, except that it isn't him. It has his face, and it's using it to look at you with contempt.
@show top suspicious
top(suspicious): You know he's only here because of what you are. The crown in your blood. Do you suppose any of them would have looked twice at a girl with a billhook?
? It knows exactly where to press.
* "Maybe not. But he's looked a good deal more than twice since." {p.guile+1; top.t+8; f.mirror='wit'}
* "Then I'll find out by asking him, not you." {top.t+12; p.heart+1; f.mirror='trust'}
* Put your fist through its face. {p.fire+1; top.r+8; f.mirror='fist'}
@if f.mirror=='fist'
The water shatters. It hurts your knuckles, and it's worth it.
@else
The false face softens. "Oh, well done," it says, in a voice much older than his, and it bows.
@end
@sfx whoosh
@clear
@bg roots zoom
@music villain
@fx embers
@place The third door: Scales
@show juniper cry left
@show celandine afraid right
They're held in thorns to the throat, one on each side of a pit. Between them hangs a great iron scale, and it's trembling.
thessaly: (From everywhere.) They stood me here, you know. They said: your child or your crown. I said, you can't be serious. They were.
thessaly: Pick one. The other one sleeps.
juniper(cry): My lady, choose her! I'm only the help! I'm only the...
celandine(angry): Don't you DARE. Don't you dare be noble at me, you wretched little shrub. {name}. She's got somebody to go home to. I've got a horse.
? The scale begins to tip.
* Save Juniper. {f.saved='juniper'; juniper.a+20; juniper.l+20; f.lost='celandine'; c.Blossoms-1} -> c12_jun
* Save Celandine. {f.saved='celandine'; celandine.a+20; celandine.l+20; f.lost='juniper'; c.Blossoms+2} -> c12_cel
* Step on to the scale yourself. {f.saved='both'; f.lost='none'; f.weakened; p.heart+3; juniper.l+20; celandine.l+20; thessaly.t+15; f.lore+1; c.Blossoms+1} -> c12_both
== c12_jun
@hide celandine
@show juniper cry
Celandine nods at you. Just once, very briskly, as though you'd got the right answer to a sum. Then the thorns close, and she looks like a lovely statue of somebody rolling her eyes.
juniper(cry): She let go. My lady, she was holding on, and when you looked at me, she let GO.
-> c12_after
== c12_cel
@hide juniper
@show celandine cry
Juniper smiles at you. That's the part you'll remember. She smiles, and every flower on her head opens, and then the thorns close.
celandine(furious): I didn't ask for this. I didn't ASK for... I'm going to take this place apart. I'm going to take it apart with my HANDS.
-> c12_after
== c12_both
You step up. The chain takes your weight. And you say to the dark: "There. That's what I'd have said, if I'd been her."
@sfx heartbeat
Something in the great heart stumbles.
The thorns take their price. They go in at your left hand, and they drink, and by the time they let you go, you can barely stand. But they let go. They let all three of you go.
thessaly: (Very quietly.) That wasn't one of the choices.
you(pain): No. It never is. That's how you know who made them up.
-> c12_after
== c12_after
@clear
@bg temple
@music title
@amb forest
@fx petals
@place Daylight
You come up into the green light on your hands and knees. And you find that when you put your palm to the earth, you can feel it. All of it. Every root from here to Hollowmere, humming like a plucked string.
> It isn't only hers. It's mine as well.
@if f.truename_hint
> And down at the bottom of it, there's a word. A small one. Somebody with a dreadful accent keeps saying it, over and over, so that he won't forget.
@if f.ring
You turn the red ring to the light. The worn word inside the band isn't worn at all, once you know what you're looking for.
YSMAY.
@set f.truename
@give shard|A True Name|Ysmay. The name he called her by. The name that is the key.
@end
@end
@show top shock
top(cry): {name}! Oh, thank every... You were in there for two DAYS.
He gets to you before you've managed to stand up. He doesn't say anything clever. He goes down in the mud and wraps himself around you like a man shielding a candle.
@set top.a+10; top.x+8; top.t+5
@if f.weakened
top(afraid): Your hand. Why's your hand so cold?
@end
@next You have what you came for, or most of it. Now you need to take it back to the people who sent you. One of them never expected you to return.

@chapter 13|The Betrayal of Spring|dungeon|Arc Four · The Ancient Threat|There's a reason it is always spring. There's a reason the prince can't sleep.
@bg bthrone
@music court
@amb palace
@fx petals
@wear blossom
@place The Court of Blossoms
The palace is exactly as you left it. That ought to have warned you.
@show ilvane smile right
ilvane(smile): Our envoy returns! And with such stories. Leave us, all of you. I want to hear them privately.
The doors close. You count them closing. Four, five, six.
@show osric sad left
Osric is standing beside the throne. He's not wearing his coat with the ink on the cuffs. He is wearing thorns.
@if f.suspect_osric || f.clue_ink
> Ink on his fingers. The hour the guards change, in a neat clerk's hand. I knew. Some part of me already knew.
@end
@sfx reveal
@cg osric
osric: I'm so sorry, child. I did like you. I'd have given a great deal for it to be anybody else.
osric: My Merrin's been asleep for forty years. She was nine. She LOOKS nine. She said, "Bring me the ash-girl, and I'll give her back to you." What would you have done? Honestly?
? The dreadful thing is that you know the answer.
* "I'd have asked for help." {osric.t+6; p.heart+1; f.osric_shame}
* "I'd have done it better." {p.guile+1; osric.r+8}
* "I'd have burned the world down. Get out of my way." {p.fire+1; osric.r+4}
@if f.told_osric
osric: You told me everything beside that fire. You thanked me for the tea. I haven't been able to drink it since.
@set f.osric_shame
@end
@cg off
@clear
@show ilvane angry right
ilvane(neutral): The Keeper wants his daughter. I want something simpler. Spring. Do you know what it costs to hold a season still for three hundred years? It has to be fed. The sleepers dream, and we drink it. If they wake, we wither.
ilvane(smile): I was running low. I needed an Ashby. So I had a rose planted at the end of a lane.
you(shock): You. It was you. You took Linnet.
@show auren cry left
auren(cry): Mother, STOP.
ilvane(suspicious): Oh, don't look at me like that, my darling. Tell her. Tell her whose seal was on the order.
@sfx impact
@music sorrow
The gold in his face has gone to ash.
auren(sad): Mine.
@bg dungeon
@amb dungeon
@fx none
@place Beneath the palace
@cg betrayal
They put you in the dark together, for a joke, with bars between you.
auren: I didn't know what it was. She said it was a planting order. A rose garden for the border. I signed forty things that day. I found out a week after, and I ran to the hedge to stop it, and there you were, with a stick, and you said, "My sister."
auren: I should have told you then. I should have told you every single hour since. I kept thinking, one more day. One more day of her looking at me like that.
@if f.saw_cracks
You think of the gold cracks in his wrists.
@end
auren: It's three years since I learned what we live on. I've been feeding the spring myself, so she'd take less from them. It's why I can't... it doesn't matter. It isn't an excuse.
? The bars are cold. He's on the other side of them with his hands open.
* "I believe you. I don't forgive you. Those are two different things." {auren.t+12; auren.r+12; p.guile+1; f.auren_status='believed'}
* Reach through the bars and take his hand. {auren.a+20; auren.t+10; auren.l+20; p.heart+1; f.auren_status='forgiven'}
* Turn your back on him. {auren.a-15; auren.x-10; auren.j+5; p.fire+1; f.auren_status='broken'; c.Blossoms-1}
@if f.auren_status=='forgiven'
He holds on to it as though it were the only thing keeping him above water. Neither of you says anything for a long time.
@end
@if f.auren_status=='believed'
auren: That's fair. That's a good deal more than fair.
@end
@if f.auren_status=='broken'
He doesn't ask you to turn round. You hear him slide down the wall. You hear him not crying, which is worse.
@end
@cg off
@music suspense
@sfx steps
@fx dark
Somewhere above you there's a thud. Then another. Then a voice says, clearly, "Oh, I DO beg your pardon," and there's a third.
@if f.saved=='juniper' || f.saved=='both'
@show juniper determined
juniper(determined): I've got the keys. I've also got the guard's trousers. It's a long story.
@else
@show celandine determined
celandine(smirk): I told the guard I'd come to gloat. Nobody ever questions that.
@end
@clear
-> c13_{top}
== c13_auren
@show auren determined
auren(determined): There's a way out through the roots of the garden. It opens for whoever carries the spring. That's still me, for now.
He leads you up through the dark with one hand on the wall, and flowers open where he touches it, and die as soon as he's gone by. At the last gate he stops.
auren(sad): I'm not asking you to forgive me on the way out of a prison I put you in. I'm only asking whether I can come and fight for you anyway. From the back. Where you needn't look at me.
? The night air is on your face.
* "You'll fight beside me. Where I can see you." {auren.a+12; auren.x+10; auren.t+8}
* "From the back. For now." {auren.r+10; auren.a+3}
-> c13_out
== c13_idris
@show idris furious
The shadows in the corner of the cell stand up and become a king. He isn't smiling. You've never seen him not even TRYING to smile.
idris(furious): Which one of them touched you?
you(tender): I'm all right.
idris(angry): I didn't ask that. I asked for a list.
He holds out his hand. You take it, and the dungeon folds like paper.
@bg library
@amb fire
@music romance
@fx motes
And you're standing among the books, in the warm, with candle-light on everything. He hasn't let go.
idris(sad): I felt you go down into that temple, and I couldn't follow. I stood at the top of those stairs for two days. I haven't prayed in three hundred years. I was very bad at it.
? You've never seen his hands shake before.
* Kiss him. {idris.a+15; idris.x+18; f.kissed_idris} -> c13_id_kiss
* "You said you'd start to depend on it. On me looking at you." {idris.t+12; idris.a+10; idris.x+8} -> c13_id_say
== c13_id_kiss
@cg kiss_idris
@sfx heartbeat
There isn't any joke in it. That's what goes through you. He kisses like somebody reading the last page first, because he can't bear not to know. And every book in the library goes silent and turns politely to face the wall.
idris: That was a mistake.
you: Was it?
idris: Enormous. Make it again.
@cg off
-> c13_out
== c13_id_say
idris(blush): I did say that. I'd hoped you'd forgotten.
idris(tender): It's too late, anyway. I depend. It's revolting. I walked past a mirror yesterday and wondered what you'd think of the coat.
-> c13_out
== c13_torrin
@fx shake
@sfx impact
The back wall of the cell falls in.
@show torrin furious
torrin(furious): {name}!
He's grey with stone dust, and he's bleeding from the knuckles. It dawns on you slowly that he hasn't brought a hammer.
you(shock): There was a DOOR, Torrin.
torrin(cry): I didn't see it. I heard you were down here. I didn't see anything.
He checks you over for wounds with enormous, careful, ruined hands. Then he picks you up, although there's nothing the matter with your legs, and you let him.
@set torrin.a+12; torrin.x+10; torrin.l+10
-> c13_out
== c13_soren
@fx snow
It gets cold. Then it gets colder than that. The lock turns white, and creaks, and bursts like a dropped glass.
@show soren angry
soren(angry): I've not left the Frost in anger for three centuries. I find that I remember how.
Behind him the entire corridor is frozen, with the guards in it, looking surprised. ("They'll thaw," he says. "Eventually. I was in a hurry.")
soren(afraid): Did they hurt you?
you(tender): You came all this way.
soren(tender): It didn't seem far.
He holds out a gloved hand. You take it, and he pulls you in against his coat, just for a second, with his face turned carefully away from yours. You can hear his heart. It's going like a bird's.
@set soren.a+12; soren.x+12; soren.l+10
-> c13_out
== c13_out
@clear
@bg dusk
@music title
@amb night
@fx motes
@wear travel
@place The road to Dusk
By dawn it's all over Aurelind. Blossoms has allied with the Rootbound Queen. The Concord's broken. And there's a price on your head, paid in roses.
There's only one Court that has walls made of night.
@next Every army in the world is moving. But tonight, in the Court of Dusk, it's the Feast of Lanterns, and nobody has the heart to cancel it.
`);
