STORY.push(String.raw`
@chapter 14|The Night of Lanterns|dusk|Arc Five · Love and Betrayal|On the longest night of the year, the people of Dusk light a lantern for what they want and carry it to the door of the person who has it.
@bg dusk pan
@music romance
@amb night
@fx motes
@wear midnight
@place The Court of Dusk, the Feast of Lanterns
They come out of the forest in hundreds, with lights in their hands. Children. Soldiers. An old couple carrying one lamp between them.
@if f.saved=='celandine'
@show celandine tender
celandine(tender): I lit one for the shrub. If you tell anyone, I'll deny it.
@else
@show juniper tender
juniper(tender): You write a wish on the paper. Then you take it to whoever's got it. I once saw a man give his to a baker. It was very moving. It was for a bun.
@end
@clear
@show oriel tender
@ex oriel tender
oriel(tender): I was married under lanterns, you know. In a field. Your father burned his thumb and pretended that he hadn't.
oriel(smile): You've got somebody's name written on your face, my love. I'd carry it to him while there's still a night to do it in.
@hide oriel
You have one lantern. The paper is blank. In three days there'll be a war. For once in your life there's nobody to feed, no hedge to cut, and no one waiting for you to be sensible.
? Whose door do you carry it to?
* Auren. He's alone in the winter garden, learning what cold is. [auren.a>=22 && f.auren_status!='broken'] {love='auren'; auren.a+10; auren.l+15; idris.j+5; torrin.j+5; f.chose} -> c14_auren
* Idris. There's a light at the top of the tower, as there always is. [idris.a>=22] {love='idris'; idris.a+10; idris.l+15; auren.j+8; f.chose} -> c14_idris
* Torrin. He's in the tents, sharpening something that's already sharp. [torrin.a>=22 && !f.torrin_friend] {love='torrin'; torrin.a+10; torrin.l+15; auren.j+6; f.chose} -> c14_torrin
* Soren. He's taken the room furthest from everybody else. [soren.a>=22] {love='soren'; soren.a+10; soren.l+15; auren.j+5; f.chose} -> c14_soren
* Write your own name on it. Tonight you belong to yourself. {love='none'; p.fire+1; p.guile+1; f.chose} -> c14_none
== c14_auren
@bg garden
@fx snow
@music romance
@wear silk
@show auren shock
He has never seen snow before. He's got his palm out, and he's watching it land.
auren(tender): It's all different. Every one. Three hundred years of flowers, and we never let ourselves have this.
You hold out the lantern. He reads the paper. He reads it again.
auren(cry): This says my name.
you(smile): I know. I wrote it.
auren(sad): {name}, I signed the...
you(tender): I know what you did. I know what you've been doing ever since to pay for it. I'm not carrying this to the prince. I'm carrying it to the man who bowed to a coat stand.
@if f.auren_waited
auren(blush): You told me once that I was engaged. I'm not. It's not daylight, and there's nobody to hear. But I did say that I'd ask again.
@end
? He's very close. There's snow on his eyelashes.
* "Then ask." {auren.x+10; f.night_tone='ask'}
* Pull him in by the collar. {auren.x+12; p.fire+1; f.night_tone='pull'}
* "Come inside. You're freezing." {auren.x+8; p.heart+1; f.night_tone='tender'}
@clear
@bg chamber
@amb fire
@cg night_auren
@music passion
@fx petals
The room they've given him has a real fire and a real winter at the window. He shuts the door and leans his back on it. All that court polish has gone. He looks like someone who's been handed something and told not to drop it.
auren: I don't want to be charming. Is that all right? I'd like to not be charming with you.
You undo the first of his buttons. There are a great many. By the fourth he's laughing, and by the seventh he isn't. His shirt slides off his shoulders, and there they are, all down his arms and across his heart: fine bright cracks, like gold in a mended cup.
You put your mouth to the first one. He says your name as if it had been knocked out of him.
@if f.night_tone=='pull'
"Impatient," he breathes, and you tell him that you've had a very long year, and then his hands are at your laces, and he's not being patient either.
@else
"Slowly," he says into your hair. "Please. I've rushed everything good I ever had." So it's slow. It's so slow that you think you might die of it.
@end
Silk whispers to the floor. Firelight goes over the two of you like water. He learns you the way he learned that garden, every hidden gate of it, and each time you catch your breath, he stops to find out why, and then he does it again.
@fx dark
@sfx heartbeat
The candle gutters. Neither of you gets up to save it.
@fx motes
...Much later, he's asleep. Truly asleep, for the first time in three years, face down, with one arm thrown across you as though somebody might try to take you away. Outside, the snow's still falling, and there isn't a flower to be seen, and he's smiling.
@set f.night; auren.t+10
-> c14_end
== c14_idris
@bg library
@fx motes
@music romance
@wear silk
@show idris neutral
There are four hundred and twelve steps. You count them, so as not to think.
idris(neutral): If that's a petition, the office is closed.
Then he turns around and sees what you're carrying.
idris(shock): ...No.
you(suspicious): No?
idris(afraid): No, I mean you've got the wrong... People don't bring those up here. I'm the one who lights the first one. That's all I do. I light it, I come up, I watch. It's a tradition.
you(tender): It's a horrible tradition.
You set the lantern down on the stack of books by his chair. He looks at his own name on the paper for a long time.
idris(sad): I'm going to say something clever in a moment. I can feel it coming. Could you possibly do something about that?
? He's never asked anybody for help before. You can tell by how badly he does it.
* Put a finger to his lips. {idris.x+12; f.night_tone='hush'}
* "Say it. I like it when you're clever." {idris.x+8; idris.a+6; f.night_tone='clever'}
* Sit down in his chair and hold out your hand. {idris.t+10; p.heart+1; f.night_tone='chair'}
@if f.night_tone=='clever'
idris(blush): I've forgotten it. That's never happened before. What have you done to me, you dreadful woman?
@end
@if f.night_tone=='hush'
He goes still. Then, very slowly, he kisses the tip of it.
@end
@if f.night_tone=='chair'
He comes and kneels on the floor and puts his head in your lap, crown and all. It takes you a while to get the crown off. It's caught in his hair. You both start laughing.
@end
@clear
@bg dchamber
@cg night_idris
@music passion
@fx stars
There are stars on the ceiling of his bedroom. They're real ones. He borrowed them, he says, some time ago, and nobody's asked for them back.
He undresses you as if he were translating something difficult and wonderful. A line at a time. Going back to be sure of it. His shadow has the good grace to go and stand on the balcony.
idris: Tell me to be quiet.
you: Never.
So he talks. He tells you, low and unsteady against your throat, exactly what he's thinking. It isn't clever at all. It's just true, one thing after another, and it takes you to pieces. When you drag your nails down his back, he loses his place in the sentence. He loses the sentence.
@fx dark
@sfx heartbeat
One by one, very discreetly, the stars go out.
@fx motes
...You wake in the small hours. He's lying on his side, looking at you, with an expression of absolute bewilderment.
idris: I slept.
you: Did you?
idris: Four minutes. I counted, afterwards. There wasn't anybody there. It was just dark. It was just nice.
And the King of Dusk, who's three hundred years old, puts his face in your shoulder and cries like a boy.
@set f.night; idris.t+10
-> c14_end
== c14_torrin
@bg tent
@amb fire
@fx embers
@music romance
@wear silk
@show torrin shock
He's got the whetstone in one hand. He looks at the lantern. He looks behind him, in case there's somebody else.
torrin(blush): That's... is that for the armoury?
you(joy): Torrin.
torrin(shock): It's got my name on it.
you(tender): It has.
He puts down the whetstone. He misses the table. It lands on his foot, and he doesn't notice.
torrin(sad): Lass, I've burned a town. I've slept on the ground for nineteen years. I snore. I don't know the names of any flowers. You could have a prince.
you(smirk): I don't want a prince. I was promised a goose.
@if !f.kissed_torrin
torrin(suspicious): When did I promise you a goose?
you(smile): You were going to. I could tell.
@end
? He starts to laugh, and it turns into something else halfway.
* "Step in," you tell him. {torrin.x+14; f.night_tone='step'}
* Take his face in your hands. "You're not that man any more." {torrin.t+14; p.heart+1; f.night_tone='tender'}
* Blow out the lamp. {torrin.x+12; p.fire+1; f.night_tone='lamp'}
@clear
@cg night_torrin
@music passion
@if f.night_tone=='step'
He steps in. He's a good student. He's a very, very good student.
@end
@if f.night_tone=='tender'
Something in him gives way, like ice going out of a river. He doesn't say thank you. He says your name, and it means the same thing.
@end
@if f.night_tone=='lamp'
"I can see in the dark, you know," he says hoarsely. "All the Embers can." "Good," you say.
@end
There's nothing slow about it, to begin with. There's a table that gets in the way, and then there isn't. There are furs, and firelight coming red through the canvas, and the heat of him all down the length of you like lying in the sun. He's laughing against your collarbone. You didn't know that it could be like this. You didn't know you'd be allowed to LAUGH.
Then you trace the old burns across his ribs, and he stops laughing. He catches your hand. He asks you, quite seriously, if you're sure.
You show him that you're sure.
@fx dark
@sfx heartbeat
Outside, the wind gets up. The canvas moves like something breathing. Someone goes by with a lantern and thinks better of it.
@fx embers
...After, you lie with your head on his chest and listen to him try not to fall asleep.
torrin: It'd have a red door. The house. If there was one.
you: Would it stick?
torrin: Aye, probably. I'm no carpenter.
you: Good.
@set f.night; torrin.t+10
-> c14_end
== c14_soren
@bg fchamber
@amb wind
@fx snow
@music romance
@wear silk
@show soren afraid
He opens the door before you knock. He's already shaking his head.
soren(afraid): I saw the light on the stairs. I hoped it was for someone else. I hoped so hard that I've been standing here with my hand on the latch.
you(tender): Read it.
soren(cry): I can't read it, {name}. If I read it, I'll have to feel it, and you know what happens to people when I...
? The door's still open. That's something.
* "It's a kiss that does it. We won't. There's a whole rest of the world." {soren.x+16; p.guile+1; f.night_tone='clever'}
* "I'm not Isaura. I'm not Wynn. The thorns don't cut me, Soren." {soren.t+14; p.fire+1; f.night_tone='brave'}
* "Then we'll sit with the door open. All night, if you like." {soren.a+14; p.heart+1; f.night_tone='door'}
@if f.night_tone=='door'
You sit on the floor on either side of the doorway with the lantern in between. It takes an hour. It takes him an hour to move his hand eleven inches.
@end
@if f.night_tone=='brave'
He looks at you as if you'd said it in a language he used to know.
@end
@if f.night_tone=='clever'
There's a pause. Then, faintly, scandalised: "...The whole rest?"
@end
@clear
@cg night_soren
@music passion
He takes off his gloves himself. He lays them side by side on the table like a man leaving his weapons at the door.
soren: No one has touched me since before your country had kings. I may be, I don't know what I'll be. Please be patient.
You're patient. You start with his hands. You kiss each knuckle, and nothing dreadful happens. The inside of his wrist. The crook of his arm. He's trembling from head to foot, and frost runs up the bedposts in long shining ferns.
There's one rule. It makes everything else unbearable. His mouth is at your throat, your shoulder, the hollow of your hip, and never, never where you both most want it. Each time you turn your face to his, he turns away at the last instant with a sound like something tearing. By midnight, not being kissed is the most intimate thing that's ever happened to you.
@fx dark
@sfx heartbeat
All the windows go white. Nobody could have seen in, even if there'd been anyone in the world.
@fx snow
...Before dawn he's lying with his forehead against yours, and both of you have your eyes shut, a breath apart.
soren: I'd forgotten that I was a body. I thought that I was only a kind of weather.
soren: I love you. I've been so careful not to know it. I'm sorry. I'm so sorry. It's the most dangerous thing I've ever said.
@set f.night; soren.t+10
-> c14_end
== c14_none
@bg dusk zoom
@show juniper smile
You write your own name. It takes up more of the paper than you expected.
You carry the lantern up the hill and sit down beside it with a stolen bottle of something violet, and for a whole night nobody needs you. Later, some of them find you anyway: your mother, with a blanket. Torrin, with a pie. Idris, pretending he's lost. Auren, who sits at the edge of the light until you throw a crust at him. Soren, who brings weather.
You laugh until your stomach hurts. In the morning you're stiff and cold and entirely your own.
@set f.night_alone; auren.t+5; idris.t+5; torrin.t+5; soren.t+5; c.Dusk+1
@clear
-> c14_end
== c14_end
@cg off
@next In the morning there's a crow at the window with a message tied to its leg. Everyone has a secret they were going to tell you tomorrow. It's tomorrow.

@chapter 15|Blood and Bargain|library|Arc Five · Love and Betrayal|Love is easy in the dark. In the morning, somebody has to say the thing out loud.
@clear
@bg library
@music suspense
@amb night
@wear travel
@fx none
-> c15_{love}
== c15_auren
@place The war room
@show ignatia neutral right
ignatia(neutral): Blossoms has forty thousand spears and a spring that heals them where they stand. We can't win while that spring flows. There's one way to stop it. Its heart is tied to a living heir. Kill the heir, and it dries.
The entire table very carefully does not look at Auren.
@hide ignatia
@show auren smile
auren(smile): I was going to bring it up after breakfast.
@sfx impact
you(furious): You KNEW? Last night you... you KNEW, and you let me...
auren(sad): I wanted one night that wasn't about it. I'm sorry. I've made a career of telling you things a day late.
you(cry): You don't get to be noble at me. You don't get to make me love you and then hand me the bill.
auren(cry): I've been a debt all my life. I thought that this way, at least, I'd be paid.
? You could shake him. You could shake him until his teeth rattled.
* "I didn't carry a lantern to a DEBT. Live, you coward. That's harder." {auren.t+15; auren.a+12; auren.l+15; p.fire+1; f.love_saved; f.secret_out}
* "Then we'll find another way to dry it. You, me, and that library." {auren.t+10; auren.a+10; p.guile+1; f.love_saved; f.secret_out; f.lore+1}
* "If it comes to that... I won't stop you." {auren.r+10; auren.a-5; f.love_doomed; f.secret_out}
@if f.love_doomed
auren(tender): Thank you.
He means it. It's the worst thing anyone's ever thanked you for.
@else
He stares at you. And then his face crumples, and he laughs, and he says, muffled, into your neck, "Nobody's ever been so rude about saving my life."
He doesn't promise. You make him promise. You make him do it twice.
@end
-> c15_end
== c15_idris
@place The locked shelf
There's one shelf in the library he's never let you touch. This morning it's open. It has a single book on it. It's a child's copybook. "Idris Vale," it says, in wobbling letters. "Aged seven. Hollowmere."
@show idris afraid
you(shock): Hollowmere.
idris(sad): I meant to burn it. I've been meaning to for three centuries.
idris(neutral): I'm not the King of Dusk. The real prince died of a fever. I was a stolen child, a page. HER page. She found me crying in a corridor and gave me a little of her own magic, so I'd live. She taught me to read.
idris(cry): And the night they buried her, I was behind the curtain. I saw all of it. I knew it was murder. I put on a dead boy's crown and I kept my mouth shut for three hundred years, because I was afraid. You asked me about the seventh throne, and I told you a RIDDLE.
? The whole tower has gone quiet, listening.
* "You were seven, Idris." {idris.t+18; idris.a+14; idris.l+20; p.heart+1; f.love_saved; f.secret_out}
* "You let me walk down into that temple not knowing." {idris.r+10; idris.t+6; idris.a-4; p.fire+1; f.idris_hurt; f.secret_out}
* "Does anyone else know? They could use it to break you." {idris.a+10; idris.r+12; p.guile+1; f.love_saved; f.secret_out}
@if f.idris_hurt
idris(sad): Yes. I did.
He doesn't defend himself. You'd wanted him to. You walk out, and get as far as step two hundred and six, and sit down, and find that he's been walking behind you the entire time, ten steps back, carrying your coat.
idris(tender): It's cold on the stairs. That's all. I'm not here. Be as angry as you like.
? You could keep going down.
* Take the coat. Take his hand with it. {f.love_saved; idris.a+10; idris.t+8}
* Take the coat. Go on alone. {f.love_doomed; idris.a-4}
@else
He sits down on the floor quite suddenly, like a puppet. You get down there with him. You read the copybook together. He was very bad at the letter G.
@end
@set f.lore+1; f.truename_hint
idris(tender): She had another name. She let me use it, when I'd had bad dreams. It began with a Y. I've never been able to say it since.
@if f.ring
You turn the ring on your finger to the light, and there, in the worn gold, it is.
@set f.truename
@end
-> c15_end
== c15_torrin
@place The camp at Dusk's border
@show ignatia neutral right
ignatia(neutral): He hasn't told you, then.
@show torrin pain left
torrin(angry): Majesty. Don't.
ignatia(sad): Ilvane has his old company. Three hundred of them, taken at the pass. She'll hang ten a day, unless General Ashgrave brings her the thorn-girl. He's had the letter for two days. I only want to know which of you I'm feeding.
@hide ignatia
you(shock): Two days. You had it in your pocket. LAST NIGHT, it was in your...
torrin(cry): I was never going to do it. I swear on the fire. I didn't tell you because I knew what you'd say. You'd say, "Take me, then." You'd have your boots on already.
@if f.vow=='bargain'
> I'll never make a bargain that someone else has to pay for. He was there. He heard me swear it.
@end
? Three hundred men. Ten a day.
* "You're right. My boots ARE on. We'll go together, and we'll get them out." {torrin.a+15; torrin.l+20; torrin.t+10; p.fire+1; f.love_saved; f.secret_out; f.rescued_company; c.Embers+2}
* "You don't get to decide what I can bear to know." {torrin.r+14; torrin.t+8; p.heart+1; f.love_saved; f.secret_out}
* "Hand me over. Let her think that she's won." {torrin.a-4; torrin.r+12; p.guile+2; f.love_doomed; f.secret_out; f.rescued_company; c.Embers+2}
@if f.rescued_company
@sfx sword
@music battle
You do it that night. It's the most stupid thing either of you has ever done, and it very nearly doesn't work. At dawn three hundred men come over the ridge, singing something filthy, with their General in the lead and you on his shoulders.
@if f.love_doomed
But there's an arrow in his side that he doesn't mention until noon. The healer doesn't meet your eyes.
@set f.torrin_wounded
@end
@else
torrin(sad): No. No, I don't. I've given orders so long that I forgot how to ask.
He holds out the letter, two days too late, like a boy with a broken plate. Celandine's old spies in the palace find another way in the end. It takes four days. That's forty men. He knows every one of their names, and so, now, do you.
@end
-> c15_end
== c15_soren
@place The tower roof, in the snow
@show soren tender
He's written you a letter, and he's folded it very neatly. You weren't supposed to find it until after.
you(furious): "By the time you read this." Really? REALLY, Soren?
soren(sad): Ah.
soren(neutral): The door I opened for them. It's still open. It's in me. That's what the curse is: I'm the hinge. If I go down into the roots and shut it from the inside, she can't get out. It would hold for ever. I worked it out in the spring of the year two hundred and six. I've only been waiting for a reason to want the world to go on.
you(cry): And I'm your REASON? You decided to die because I made you HAPPY?
soren(cry): When you say it like that, it sounds...
you(angry): It sounds like something a MAN thought of!
? He's holding on to the parapet. There's ice all the way up his arms.
* "You've been trying to die since before I was born. Try the other thing." {soren.t+16; soren.a+14; soren.l+20; p.fire+1; f.love_saved; f.secret_out}
* "A hinge opens both ways. What if we don't shut it? What if we let her out right?" {soren.r+16; soren.a+10; p.guile+1; f.lore+1; f.love_saved; f.secret_out}
* "...Would it work?" {soren.t+8; f.love_doomed; f.secret_out}
@if f.love_doomed
soren(tender): Yes. I think it would.
You stand together and watch the snow. You've never hated anyone as much as you hate that small, relieved smile.
@else
He looks at you, stricken. And then, very slowly, he takes the letter out of your hand and lets the wind have it.
soren(blush): I don't know how to do the other thing. You'll have to show me. I expect I'll be dreadful at it.
@end
-> c15_end
== c15_none
@place The war room, morning
@show auren sad left
@show idris neutral right
auren(determined): Before anyone draws a map, there are some things that ought to be said. I'll start. The spring's tied to my life. If I die, Blossoms stops healing. I'd rather not. But you should all know.
idris(sad): How bracing. Well, then. I'm not the King of Dusk. I'm a stolen child from Hollowmere who was hiding behind a curtain when we buried a living woman. She taught me my letters.
@show torrin sad left
torrin(sad): My queen's enemies have my old company. They want {name} in trade. The answer's no. I wanted somebody to know that it cost something.
@show soren neutral right
soren(neutral): I opened the door.
There's a very long silence.
you(tender): ...Is that everybody?
? They're all looking at you as though you were a judge.
* "Good. Now we can win. Nobody left in this room can be blackmailed." {p.guile+1; auren.t+8; idris.t+10; torrin.t+8; soren.t+8; f.secret_out; f.rescued_company}
* "Come here. All of you. Oh, for heaven's sake, come HERE." {p.heart+1; auren.a+8; idris.a+8; torrin.a+8; soren.a+10; f.secret_out}
* "Idiots. I'm going to war with IDIOTS." {p.fire+1; auren.r+8; idris.r+10; torrin.r+8; soren.r+8; f.secret_out}
@set f.lore+1; f.truename_hint
idris(tender): She'd another name, by the way. The Queen. She let me use it when I'd had a nightmare. It began with a Y.
@if f.ring
You turn the red ring to the light, and there it is, in the worn gold.
@set f.truename
@end
-> c15_end
== c15_end
@if f.truename
@give shard|A True Name|Ysmay. The name he called her by. The name that is the key.
@end
@clear
@next It's done. It's all been said. In two days, on the plain where the seventh throne once stood, the armies will meet.

@chapter 16|The Eve of War|tent|Arc Five · Love and Betrayal|Count your friends. Then count them again, more slowly.
@bg camp pan
@music title
@amb fire
@fx motes
@wear armor
@sfx unlock
@place The war camp on Thornfield
Somebody's made you armour. It has roses on the breastplate and somebody's idea of a joke engraved inside the collar: IT'S A TRICK OF THE LIGHT.
@if f.hettie_bag
> Hettie's note. For when it's really bad. I suppose this counts.
You break the jam seal. It says: "You have always been enough. Also I have moved in and your father likes me better than you. COME HOME AND FIGHT ME FOR HIM. H."
You laugh until you have to sit down on a barrel.
@set f.read_note; p.heart+1
@end
They come over the hills as the sun goes down.
@if c.Embers>=2
@show ignatia determined
ignatia(determined): The Embers keep their word. Eight thousand. I told them you hit a hound with a stick. By the time it got to the back of the column, it was a dragon.
@set f.ally_Embers
@hide ignatia
@end
@if c.Tides>=2
@show maris smile
maris(smile): You can't bring a navy to a field. So I brought the river. It's just over there. It's in a very bad mood.
@set f.ally_Tides
@hide maris
@end
@if c.Frost>=2
@show soren determined
soren(determined): There are four hundred of us. Four hundred came.
@set f.ally_Frost
@hide soren
@end
@if c.Dusk>=2
@show idris smirk
idris(smirk): Dusk doesn't have an army. Dusk has everybody ELSE'S army's secrets. Three of Ilvane's captains have just remembered urgent business abroad.
@set f.ally_Dusk
@hide idris
@end
@if c.Veils>=1
@show oriel determined
@ex oriel determined
oriel(determined): The Veils will fight. We'll make them see forty of us for every one. I've had some practice at hiding my daughters.
@set f.ally_Veils
@hide oriel
@end
@if c.Blossoms>=2
@show celandine determined
@if f.lost=='celandine'
@hide celandine
A column of Blossom guards comes in under a white flag. "Lady Celandine's household," says the captain. "She left us orders, in case. They were very rude. We're yours."
@else
celandine(smirk): Half my mother-in-law-to-have-been's guard would like to change sides. I told them that they could if they brought their own lunch.
@end
@set f.ally_Blossoms
@hide celandine
@end
@if allies<=2
You wait until it's full dark. Nobody else comes.
> So few. I thought there would be more. I should have listened more, or shouted less, or asked differently. I should have ASKED.
@end
@if allies>=4
You stand on the wagon and look at the fires. They go on and on. People who've hated each other for three hundred years are arguing about how to cook an onion.
> I did that. A hedge-cutter did that.
@end
@clear
@bg tent
@amb fire
@fx none
@music romance
@place Your tent, midnight
-> c16_{love}
== c16_auren
@show auren tender
auren(tender): I've been told there are speeches that one makes. I had a lovely one. It's gone.
He's holding a small clay pot. There's a twig in it.
auren(blush): It's an apple tree. It has to have a winter or it won't fruit. We've never been able to grow one. I thought, if there's an after, I'd like to plant it and then be extremely patient.
? He's putting the future in your hands. It's about four inches tall.
* "It'll need a south wall. I know about hedges, I'll show you." {auren.a+10; auren.l+10; f.last_words='future'}
* Kiss him until he stops talking. {auren.x+12; f.last_words='kiss'}
* "Whatever happens tomorrow, I forgive you. All of it." {auren.t+15; p.heart+1; f.last_words='forgive'; f.auren_status='forgiven'}
You fall asleep in your armour, tangled up like puppies, with a twig in a pot at the head of the bed.
-> c16_end
== c16_idris
@show idris neutral
idris(neutral): I've made a list of everything I've never told you. It's alphabetical. It's quite long. I got to "apricots, inexplicable fear of," and thought, I shan't have time.
idris(sad): I've outlived everyone I ever loved. I was rather good at it. I'd like it very much if you didn't turn it into a habit.
? His shadow has its arms around you already. It's always been the braver one.
* "Read me the list. Start at B." {idris.a+12; idris.l+10; f.last_words='future'}
* "Say it. The thing you keep walking around." {idris.t+15; idris.x+8; f.last_words='say'}
* "Then don't let go of me tomorrow." {idris.l+12; p.fire+1; f.last_words='hold'}
@if f.last_words=='say'
idris(cry): I love you. There. It's a perfectly ordinary sentence. People say it to DOGS. Why are my hands shaking?
@end
He sleeps for eleven minutes that night. You stay awake, on purpose, to see it.
-> c16_end
== c16_torrin
@show torrin blush
There's a noise outside the tent. It's a honk.
torrin(blush): I got you a goose.
you(joy): You did NOT.
torrin(smile): She bit a colonel. I think she's got promise.
The goose regards you both with contempt and goes to sleep on his cloak. He sits down beside you, and he's quiet for a while.
torrin(tender): I've never been afraid before a battle. Not once. I thought that it was courage. It wasn't. I just didn't have anything.
? He's holding your hand in both of his, very carefully, as though it might be dropped.
* "Red door. It sticks. I kick it every morning." {torrin.a+12; torrin.l+12; f.last_words='future'}
* "Marry me. Now. The goose can be witness." {torrin.a+15; torrin.x+10; p.fire+1; f.married; f.last_words='marry'}
* "You stay behind MY shield tomorrow. That's an order." {torrin.r+12; torrin.l+8; f.last_words='shield'}
@if f.married
torrin(cry): Aye. Yes. AYE. Hold on. Somebody. SOMEBODY FIND A PRIEST.
They find a cook who was once nearly a priest. The goose bites him, too. It's the best wedding there's ever been.
@end
-> c16_end
== c16_soren
@show soren afraid
soren(afraid): I shouldn't be here. I walked past four times. The sentries have started to wave.
You look down at the red ring, warm on your hand. HER ring. It was her curse, and her blood is in you, and you've been slow. You've been so slow.
you(shock): Soren. Who made the curse?
soren(sad): She did. You know that.
you(determined): And who's her heir?
? He's gone as white as the canvas.
* "I take it back. On her behalf. It's done. You're forgiven." {f.uncursed; soren.t+20; soren.a+15; p.heart+2; f.last_words='free'} -> c16_so_free
* "I could try. But if I'm wrong, I freeze. You choose." {soren.t+15; soren.r+15; f.last_words='choice'} -> c16_so_choice
== c16_so_free
The ring goes hot. There's a sound, a long way down and a long way off, like a lock that's been painted shut. And then it's just a tent, and rain on the canvas.
RAIN. Not snow. Around him, for the first time in three centuries, it's raining.
soren(cry): I'm warm. {name}, I'm, is this... is this what it's LIKE?
-> c16_so_kiss
== c16_so_choice
soren(cry): Nobody's ever let me choose.
He thinks about it for so long that the candle burns down a finger's width. Then he takes your face in his bare hands.
soren(determined): I choose to believe you.
@set f.uncursed
-> c16_so_kiss
== c16_so_kiss
@clear
@cg kiss_soren
@sfx heartbeat
@music passion
You wait for the cold. It doesn't come. What comes is his mouth, clumsy and astonished, and salt, and a sound like a frozen river letting go. He kisses you once, and pulls back in terror to look at you. You're still there. You're pink. You're laughing.
soren: Again. I want to be sure. For scientific...
You make sure. You go on making sure until the candle's gone.
@set soren.x+15; soren.l+15
@cg off
-> c16_end
== c16_none
@show juniper sad
@if f.lost=='juniper'
@clear
@show celandine sad
celandine(sad): I can't sleep either. I keep wanting to insult her cleaning.
@else
juniper(sad): I've polished everything. Twice. I polished Ser Torrin while he was standing still.
@end
You sit up with whoever's awake. You write three letters. One is to your father, one to Linnet, and one to yourself, in case you should want it afterwards. It says: YOU CHOSE THIS. YOU'D CHOOSE IT AGAIN.
@set p.fire+1; f.last_words='self'
-> c16_end
== c16_end
@clear
@bg camp zoom
@music suspense
@amb wind
@fx petals
Before dawn you walk out alone to the edge of the field. The Briar's there. It has come right up to the pickets in the night. It's in full bloom.
anon: Last chance, little ash. Lie down in the flowers. Nobody has to die but you.
? For a moment it does look soft.
* "I'll see you at noon, Grandmother." {p.fire+1; thessaly.r+15; f.called_gran}
* "I haven't given up on you. I wanted you to know that." {p.heart+1; thessaly.a+15; thessaly.t+10; f.hope_her}
* Say nothing. Pick one rose and put it in your hair. {p.guile+1; thessaly.r+10}
@next The sun comes up red. Somebody blows a horn. And that's the end of anybody deciding anything slowly.
`);
