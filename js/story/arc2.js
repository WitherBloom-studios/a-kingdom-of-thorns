STORY.push(String.raw`
@chapter 4|The Court of Blossoms|blossom|Arc Two · The Faerie Kingdom|It is always spring here. It has occurred to nobody to ask what that costs.
@bg blossom pan
@music wonder
@amb forest
@fx petals
@wear travel
@place The Court of Blossoms
It is spring here. It has been spring here for three hundred years.
@show auren smile
auren(smile): My great-grandmother didn't care for autumn, so she abolished it. We're a very reasonable family.
you(suspicious): Where does it go? The autumn.
His smile stays exactly where it is. It's only that he stops being behind it.
auren(neutral): That's an extraordinary question. Please don't ask it at dinner.
@bg bthrone
@amb palace
@music court
@show ilvane neutral right
The Queen of Blossoms sits on a throne that's still growing. She does not look old. She looks finished, like a carving.
ilvane(smile): So this is what the hedge let in. Come closer, child. I don't bite in the mornings.
ilvane(suspicious): What is your name?
? Everyone in the room has stopped fanning themselves.
* Tell her your name. "{name} Ashby, of Hollowmere." {p.heart+1; f.gave_name; ilvane.t+4; c.Blossoms+1} -> c4_name
* "You may call me the Thorn-Cutter." {p.guile+1; f.kept_name; ilvane.r+8; idris.r+5} -> c4_kept
* "I'll trade you. My name for my sister." {p.fire+1; f.kept_name; ilvane.r+4; ilvane.a-6; c.Blossoms-1} -> c4_trade
== c4_name
Someone at the back of the hall gasps. The Queen closes her eyes as though you had put a sweet on her tongue.
ilvane(smile): Ashby. Yes. I thought it might be.
Beside you, Auren has gone white.
-> c4_terms
== c4_kept
ilvane(smirk): Somebody taught you manners. Or fear. They're the same lesson.
auren(smile): (Very softly.) Well done.
-> c4_terms
== c4_trade
The silence has edges. Then the Queen laughs, and a hundred courtiers laugh half a second after her.
ilvane(angry): I do not trade for what's already on my table.
-> c4_terms
== c4_terms
ilvane(neutral): Your sister sleeps. All the sleepers sleep. It's the Briar's tithe, and the Briar holds up the sky between your world and ours. If I could spare her, you understand, I'd have to choose another.
you(angry): Then I want to speak to whoever made that bargain.
ilvane(smile): The six thrones made it together. They'll be under my roof in three nights. If all six consent, a sleeper may be woken. It has never happened.
auren(determined): She could address the Concord. As a guest of Blossoms. Under my protection.
ilvane(suspicious): Under yours. How gallant. And what will the Courts say, when my son brings a mortal to the masque three weeks after his betrothal?
> Betrothal.
@show celandine smile
@hide ilvane
celandine(smirk): They'll say she needs a better dressmaker.
@set f.know_betrothal
She's silver-gold and faultless, with violet eyes that have already priced your boots.
celandine(smile): Lady Celandine Marr. I'm the betrothal. Don't look so stricken, Auren, I'm not going to faint on her.
? She offers you her fingertips.
* Curtsey, exactly as deep as she did. {p.guile+1; celandine.r+8} -> c4_cel_a
* Shake her hand like a farmer. {p.fire+1; celandine.a+3; auren.a+4} -> c4_cel_b
* "Do you want to marry him?" {p.heart+1; celandine.t+10; f.asked_cel; celandine.r+4} -> c4_cel_c
== c4_cel_a
celandine(suspicious): Hm. You learn quickly. I'll have to be careful to be interesting.
-> c4_guest
== c4_cel_b
Her eyebrows go up. Auren makes a noise that he turns into a cough.
celandine(smirk): Goodness. I believe I've been harvested.
-> c4_guest
== c4_cel_c
For one second the face behind the face looks out, startled.
celandine(neutral): What a peculiar thing to ask. Nobody has.
She walks away with a perfectly straight back, and she doesn't answer.
-> c4_guest
== c4_guest
@clear
@bg chamber
@amb night
@music romance
@place The guest chamber
The bed is bigger than your kitchen. Something in the wardrobe sneezes.
@show juniper shock
juniper(shock): I wasn't snooping! I was dusting. From the inside.
She's about as tall as your shoulder, green as new leaves, with a wreath of living flowers that have all turned round to look at you.
juniper(smile): Juniper Quill. Hedge-sprite. I'm to be your maid, and I'm supposed to report on you to the Queen every night. I thought I'd just say so. I'm bad at secrets.
? You decide what to do about Juniper.
* "Then let's agree on what you'll tell her." {juniper.t+10; p.guile+1; f.juniper_ally} -> c4_jun_a
* "I'd rather have a friend than a spy." {juniper.a+12; juniper.l+8; p.heart+1; f.juniper_ally} -> c4_jun_b
* "Get out, please." {juniper.a-8; p.fire+1} -> c4_jun_c
== c4_jun_a
juniper(joy): Ooh. A conspiracy. I've always wanted to be in one, but nobody asks the help.
-> c4_gown
== c4_jun_b
Every flower on her head opens at once.
juniper(cry): Sorry. They do that. It's just, people don't say it out loud.
-> c4_gown
== c4_jun_c
juniper(sad): Right. Yes. I'll be... I'll just be on the other side of the door, then. If you want anything. Or don't.
You listen to her not walking away for a long time.
-> c4_gown
== c4_gown
@wear blossom
@sfx unlock
There's a gown on the bed the colour of an apology. It fits perfectly, which means somebody measured you while you weren't looking.
@if f.juniper_ally
juniper(smile): He chose it himself, you know. The prince. He sent back four.
@end
@sfx door
@hide juniper
@show auren tender
A knock. Auren, without his crown, with two cups and a guilty expression.
auren(sad): I should have told you about Celandine before my mother could enjoy it. It's a treaty with a pretty face on it. That isn't an excuse. She deserves better than to be one, too.
auren(tender): I did mean it, though. My protection. You have it, whether or not you want my company.
? He's standing in the doorway, and he won't come in unless you say so.
* "Come in. Tell me the truth about something." {auren.a+8; auren.t+6; auren.x+6; f.auren_truth} -> c4_truth
* "Why did you go white when I said my name?" [f.gave_name] {auren.t-3; auren.r+8; f.suspect_auren; f.lore+1} -> c4_white
* "Goodnight, Your Highness." {auren.r+4; auren.x+4; p.guile+1} -> c4_night
== c4_truth
He comes in. He sits on the floor, in all that embroidery, with his back against the bed.
auren(sad): The truth. All right. I haven't slept through a night in three years. I'm so tired that yesterday I bowed to a coat stand.
you(joy): Did it bow back?
auren(joy): It was very gracious.
You drink something that tastes like apricots. He falls asleep in the middle of your sentence with his head tipped back against the mattress, and he looks, for the first time, breakable.
> In the candlelight, there are fine gold cracks in the skin of his wrists. As if he'd been mended.
@set f.saw_cracks
-> c4_end
== c4_white
The cup stops halfway to his mouth.
auren(afraid): Because names are heavy here. And my mother has been waiting to hear that one for a long time.
you(suspicious): Why?
auren(sad): Ask me when the Concord's over. Please. I'll have either fixed it or I won't deserve to be asked.
-> c4_end
== c4_night
auren(smile): Goodnight, Thorn-Cutter.
He says it as if it were a title. You close the door and lean against it, and you're smiling at the ceiling like a fool.
-> c4_end
== c4_end
@next In three nights the six Courts will dance under one roof. Everyone will be wearing a mask. Most of them won't need one.

@chapter 5|The Masque of Six Courts|ballroom|Arc Two · The Faerie Kingdom|One night. Six Courts. Four hands held out to you.
@bg chamber
@music court
@amb palace
@show juniper joy
juniper(joy): Three gowns arrived. THREE. One from the prince, one with no card at all, and one that was slightly on fire.
@dress The masque|Choose what the Courts will see|rose|midnight|flame
@if outfit=='rose'
juniper(smile): The Gilded Rose. That's the prince's. Oh, he'll walk into a wall.
@set auren.x+8; auren.a+3; c.Blossoms+1; idris.j+2
@end
@if outfit=='midnight'
juniper(shock): A Theft of Stars. That's Dusk silk. That's the KING'S silk. He's never sent anyone anything except bad news.
@set idris.x+8; idris.a+3; c.Dusk+1; auren.j+4
@end
@if outfit=='flame'
juniper(joy): Cinder and Silk! From the Embers. The note says "Not my idea. You'd look good though. T.A." He's crossed out the second part.
@set torrin.x+8; torrin.a+3; c.Embers+1; auren.j+2
@end
@clear
@bg ballroom pan
@music ball
@fx motes
@sfx bell
@place The Masque of Six Courts
A thousand candles. A thousand masks. When you come down the stairs, the music does not stop. That would be vulgar. But every single dancer turns so as to keep you in view.
@show maris smile right
maris(smile): So you're the little stone that's been dropped in our pond.
Her gown is made of scales and her eyes are gold. The sea seems to move under her skin.
maris(neutral): Maris Thalorne, of the Tides. That one with the fire on her head is Ignatia. She'd like to eat you. The empty chair by the window is the Veiled Regent, who never comes. Everyone always asks what she's hiding. I ask who.
@hide maris
@show ignatia smirk right
ignatia(smirk): I'd not EAT her, Maris. There's no meat on her. Girl. My General says you struck a briar-hound.
@if f.tamed_hound
ignatia(suspicious): Or petted it. He seems confused. I don't care for him confused.
@end
ignatia(neutral): In the Embers, we respect people who hit things. Come and see us, if you live.
@hide ignatia
The music changes. It's something slow in three, with a dark cello under it. The floor clears around you, and you understand that this has been arranged. You're about to be asked. Whom you answer will be in every letter written tonight.
@show auren tender left
auren(tender): I've had one idea in my head all day, and it's this. May I?
@show idris smirk right
idris(smirk): He's going to tread on you. He leads like a man apologising.
You didn't see this one arrive. You're not sure he did arrive. He was a shadow by the pillar, and then he was a king leaning on it.
idris(neutral): Idris Vael. Dusk. I collect secrets, and you're the first new one in a century. Dance with me and I'll tell you what everyone here is afraid of.
@hide auren
@show torrin blush left
torrin(blush): I don't... this isn't my... look. There's a dance. If you wanted. I'm told I'm like being waltzed by a barn.
@hide idris
@show soren neutral right
The fourth has said nothing at all. White hair, white coat, gloves to the elbow. He's standing where the window lets the cold in, and nobody is standing near him.
soren(neutral): You're shivering. I apologise. That's me.
He bows and begins to leave.
? Four men. One dance. The whole of Aurelind is counting.
* Prince Auren, who has had one idea all day. {auren.a+10; auren.x+10; idris.j+4; torrin.j+4; celandine.a-3; f.danced='auren'; c.Blossoms+1} -> c5_auren
* King Idris, who'll tell you what they're afraid of. {idris.a+8; idris.x+10; auren.j+7; f.danced='idris'; c.Dusk+1; f.lore+1} -> c5_idris
* Torrin, who is like being waltzed by a barn. {torrin.a+10; torrin.x+10; auren.j+5; f.danced='torrin'; c.Embers+1} -> c5_torrin
* Catch the cold one's sleeve. "Wait." {soren.a+10; soren.x+10; auren.j+4; f.danced='soren'; c.Frost+1} -> c5_soren
== c5_auren
@clear
@cg dance_auren
@sfx cloth
He does not tread on you. He dances the way other people pray.
auren: Everyone's staring.
you: At you.
auren: No. I promise you. I've been stared at all my life, and I know what it feels like, and this isn't it.
His hand is spread between your shoulder blades. When you turn, he turns a half-second late, because he was looking.
auren: If I asked you to leave tonight. Go home, right now, through the hedge, and never come back. Would you?
you: Not without Linnet.
auren: No. No, of course not.
He pulls you closer, and it feels exactly like someone bracing for a blow.
-> c5_after
== c5_idris
@clear
@cg dance_idris
@sfx cloth
He leads with two fingers and no effort whatsoever. His shadow, on the floor, is dancing slightly better than he is.
idris: Smile. They'll think I'm being charming.
you: Aren't you?
idris: I'm being informative. Look at the thrones. Six. Now look at the floor between them.
A circle of paler stone, as if something had stood there for centuries and been dragged away.
idris: There were seven. That's what they're afraid of. Not that you came through the Briar, little thief. That it LET you.
He dips you, and his mouth is a breath from your ear.
idris: Now laugh, as if I'd said something indecent.
You do laugh. You hadn't meant to. For an instant he looks as if you'd picked his pocket.
-> c5_after
== c5_torrin
@clear
@cg dance_torrin
@sfx cloth
It IS like being waltzed by a barn. A warm one, that's concentrating very hard.
torrin: One, two... sorry. Three. Sorry.
you: Stop looking at your feet.
torrin: If I look up, I'll be looking at you, and then we'll both go in the punch.
So you take his chin and turn it up, and he looks at you. He forgets to count. And it turns out that when he isn't counting, he's good. He lifts you clean off the floor on the turn, and half the Embers contingent roars.
torrin: I haven't done that since before the war.
you: Danced?
torrin: Laughed at a party.
-> c5_after
== c5_soren
@clear
@cg dance_soren
@sfx cloth
He looks at your hand on his sleeve as if it were a bird that might fly off.
soren: You don't know who I am.
you: No. You looked like the only other person here who wanted to go home.
He dances as if there were glass between you. Never closer than he has to be. The gloves never slip. It ought to feel like being refused, and instead you're aware of every inch of the air he's leaving.
soren: Soren. Of the Frost. They'll tell you by breakfast not to do that again. You should listen.
you: What happens if I don't?
soren: I expect I'll look forward to it.
He seems more surprised by that than you are.
-> c5_after
== c5_after
@cg off
@bg ballroom
@show celandine suspicious
celandine(suspicious): Well. That was a declaration of war in at least two languages.
@if f.asked_cel
celandine(neutral): You asked me something the other day. The answer's no. I don't want to marry him. I want to be somebody nobody dares arrange. Tell anyone and I'll have you turned into a footstool.
@set celandine.t+8; f.cel_secret
@else
celandine(smirk): A word of advice, since nobody gave me any. In this house, the ones who are kind to you want something. So do the others, but they'll say so.
@end
@hide celandine
@sfx impact
@fx shake
@music suspense
Every candle in the ballroom goes out.
@fx dark
anon: SIX LITTLE CHAIRS.
It comes up through the floor. Through the soles of your shoes. Somebody screams.
anon: SIX LITTLE CHAIRS AND NOBODY SAVED ME A SEAT.
@sfx thorns
Black briar bursts through the marble where the seventh throne once stood. And it comes for the nearest living thing. That's a boy with a tray of glasses, who's too frightened to move.
? The great lords of Aurelind are backing away.
* Throw yourself over the boy. {p.heart+2; torrin.r+10; soren.r+10; auren.a+5; f.saved_page; c.Frost+1; c.Tides+1}
* "STOP." You say it to the thorns. {p.fire+2; f.commanded_ball; idris.r+10; f.lore+1; c.Dusk+1; c.Blossoms-1}
* Shout to the lords. "It's one hedge! Are you nobility or furniture?" {p.guile+1; p.fire+1; ignatia.r+12; c.Embers+2; f.shamed_lords}
@if f.saved_page
You hit the floor with your arms around him. The thorns close over you both like a cage, and there they stop. Not one of them touches your skin.
@end
@if f.commanded_ball
It stops. It stops dead, a thousand thorns quivering an inch from the child's eyes. And in the ringing silence every face in the room turns from the monster to you.
@end
@if f.shamed_lords
ignatia(joy): HA! You heard her, you ornaments!
Fire takes the briar from one side and gold light from the other, and the boy scrambles free under a table.
@end
@fx motes
Candles flare. The thing is gone. There's a black flower growing out of the marble, and a smell of rain.
@show osric tender
osric(tender): Easy, child. Easy. It's over. Sit down before your knees make the decision for you.
An elderly man with ink on his cuffs puts his own coat around your shoulders.
osric(smile): Osric Fenn. I keep the Concord's records, and its peace, on the nights when it has any. You did a brave thing in a room full of people who'd rather not have seen it.
> He's the first person here who has looked at me and seen someone who might be cold.
@set osric.t+10
@next At the top of the stairs Queen Ilvane has not moved at all. She's smiling. She looks like a woman whose key has just turned in a lock.

@chapter 6|What the Dark Keeps|garden|Arc Two · The Faerie Kingdom|No one in the palace is asleep. Four windows are still lit.
@bg chamber
@music suspense
@amb night
@place After the masque
You can't sleep. Every time you close your eyes you hear it: nobody saved me a seat.
There's a jug of water, a book in a language that keeps moving, and four notes pushed under your door.
? Which one do you put in your pocket?
* Gold ink: "I'm in the garden. I'm no good company. Come anyway? A." {f.visited='auren'; auren.a+6; auren.x+8} -> c6_auren
* No ink. Just a shadow, folded like paper, pointing east. {f.visited='idris'; idris.a+6; idris.x+6} -> c6_idris
* Block capitals: "TRAINING YARD. LEARN TO HOLD A KNIFE." {f.visited='torrin'; torrin.a+6; torrin.x+6} -> c6_torrin
* A sheet of frost with a single word melting on it: "Sorry." {f.visited='soren'; soren.a+8; soren.x+6} -> c6_soren
== c6_auren
@bg garden
@music romance
@fx petals
@show auren sad
He's sitting on the lip of the fountain with his coat off. He looks up as though you were the end of a long sum.
auren(tender): You came.
you(smile): You asked badly. It was charming.
auren(joy): I had four drafts. One of them rhymed.
He shows you the garden the way a boy shows you a treehouse. The rose that only opens for liars. ("It's never closed at me, I've stopped taking it personally.") The bench where he hid from his fencing master for eleven years.
auren(sad): I used to think I'd be a good king. Then I found out what one costs. Do you ever feel as though you were born already owing somebody?
you(sad): Every day since I was twelve.
He looks at you then, and neither of you is joking any more.
auren(tender): There's a petal on your... may I?
His thumb brushes your lower lip. There's no petal. You both know there's no petal.
? The fountain is very loud.
* Close the distance. {auren.a+8; auren.x+14; f.kissed_auren; celandine.a-2} -> c6_auren_kiss
* "You're engaged, Auren." {auren.r+12; auren.t+6; auren.x+4; f.auren_waited} -> c6_auren_no
* "Tell me what you're hiding, and then kiss me." {auren.t+4; auren.x+8; p.guile+1; f.suspect_auren} -> c6_auren_ask
== c6_auren_kiss
@cg kiss_auren
@sfx heartbeat
He makes a small sound, like a man putting down something heavy. His hands come up to your face, and they are shaking, and he kisses you as if he'd been told he had one minute of it to last him all his life.
He tastes of apricots. The roses along the wall open, one after another, all the way down into the dark.
auren: I'm going to break it off with her. I should have done it before you ever came. I want to have done one thing in the right order.
@cg off
-> c6_attack
== c6_auren_no
He takes his hand back at once. He doesn't argue. That's what undoes you a little.
auren(tender): Yes. I am. You're right, and I'm ashamed you had to be the one to say it. I'll mend it. And then I'll ask you again, in daylight, where anyone can hear.
-> c6_attack
== c6_auren_ask
auren(cry): You're too clever to have come here.
He leans his forehead against yours. For a moment you think he'll say it.
auren(sad): If I tell you now, you'll never look at me like this again. Let me have it one more night. I know that's cowardly. I know.
-> c6_attack
== c6_idris
@bg library
@music romance
@fx motes
The shadow leads you down a corridor that wasn't there at supper, and out into a library that can't possibly be in this palace.
@show idris smirk
idris(smirk): It isn't. It's mine. I folded the distance. Don't touch the third shelf, it's sulking.
Books drift about overhead like sleepy birds. He's sprawled in a window with his boots on the sill and no crown, and he looks younger, and very tired.
idris(neutral): The rule of the house is simple. A secret for a secret. You first. Guests always do.
? You could give him something small. He'd know.
* "I was relieved. When Linnet said she was leaving, for one second, I was relieved." {idris.t+12; idris.a+8; p.heart+1; f.idris_secret} -> c6_id_true
* "I stole your bookmark. Just now." {idris.a+8; idris.x+10; idris.r+8; p.guile+1; f.idris_secret} -> c6_id_steal
* "I don't have secrets. I have chores." {idris.a+4; idris.r+4} -> c6_id_chore
== c6_id_true
The mockery goes out of his face like a lamp being turned down.
idris(tender): That one was real. Most people give me an affair.
idris(sad): Then here's yours. I don't sleep. Not badly. At all. I remember every single person I've ever lost, quite clearly, all at once, and closing my eyes only gives them somewhere to stand.
-> c6_id_seven
== c6_id_steal
You hold it up. He looks at his book. He looks at the bookmark. He looks at you.
idris(joy): Three hundred years. Assassins. Diplomats. One very determined goose. Nobody has ever...
He laughs. It cracks in the middle, as if it hadn't been used in a while.
idris(blush): Keep it. You've earned a real one. I don't sleep. I've not slept since before your village had a name. I come here instead, and I read to the dead.
-> c6_id_seven
== c6_id_chore
idris(smirk): That's the saddest thing anyone's ever said in this room, and a man once died in it.
-> c6_id_seven
== c6_id_seven
you(determined): Tell me about the seventh throne.
idris(neutral): There was a High Queen. Her name was Thessaly. The histories say she went mad, and the six Courts were forced to put her to sleep. It's a very well-written history. I checked who paid for it.
@set f.lore+1; f.heard_thessaly
He's come close enough that you can see that his eyes aren't black at all. They're violet, right down at the bottom, like something shining in a well.
idris(tender): Go to bed, little thief. If you keep looking at me as though I were a person, I'll start to depend on it.
@set idris.x+6
-> c6_attack
== c6_torrin
@bg arena
@music court
@amb fire
@place The Embers' practice yard
@show torrin neutral
@ex torrin smile
torrin(smile): You came. Good. You hold a blade like you're about to butter it.
He's in his shirtsleeves, and his shirt is mostly a suggestion. You look at the knife. You look only at the knife.
torrin(determined): Feet apart. Wider. Now stop thinking about your hand. Your hand's not the weapon. You are.
He stands behind you to correct your elbow. You can feel the heat coming off him, like a banked stove. When he speaks, you feel it in your spine.
torrin(neutral): When someone bigger grabs you, you don't pull away. They expect it. You step IN. Say it.
you(determined): Step in.
torrin(smile): Remember that. If you remember nothing else about me, remember that.
@set f.step_in
He turns you round and catches your wrist. Slowly. A lesson. You step in. And then you're standing chest to chest under the torches, and neither of you is demonstrating anything.
? His breathing has changed.
* Kiss him. {torrin.a+10; torrin.x+14; f.kissed_torrin_early; p.fire+1} -> c6_tor_kiss
* "How did you get the scar?" {torrin.t+14; torrin.a+6; p.heart+1; f.torrin_scar} -> c6_tor_scar
* Sweep his legs. {torrin.r+14; torrin.a+8; torrin.x+8; p.guile+1} -> c6_tor_sweep
== c6_tor_kiss
@sfx heartbeat
You step in. He makes a startled noise against your mouth, and then an arm like an oak bough goes round your waist and your feet leave the ground.
It's quick and it's rough and it's extremely good. When he sets you down, he looks poleaxed.
torrin(blush): That's... that wasn't in the drill.
you(smirk): I thought I'd improvise.
-> c6_attack
== c6_tor_scar
He's silent so long that you think you've broken it.
torrin(sad): Winterhold. A town of the Frost. My queen said burn it, and I burned it. I was very good at my job. A girl came out of the smoke with a kitchen knife and opened my face, and I let her, and I've been trying to deserve it ever since.
torrin(neutral): She told me to do it again, the next spring. Another town. I laid my sword at her feet instead. That's why I hunt hounds in other people's woods now.
You put your hand over the scar. He closes his eyes.
-> c6_attack
== c6_tor_sweep
He goes down like a felled chimney. For one awful second you think you've killed a general.
torrin(joy): AGAIN. Do that again. Gods. I think I'm in love.
There's a short pause in which both of you decide to pretend he didn't say that.
-> c6_attack
== c6_soren
@bg blossom zoom
@music romance
@fx snow
@place The highest terrace
It's snowing on the terrace, and nowhere else in the whole of spring.
@show soren sad
soren(sad): I shouldn't have written. I find I'm out of practice at not writing.
There's a small table laid with one cup. When he sees you looking, he slides it across to you. It's hot. He's warming it by keeping his own hands well away.
soren(neutral): They'll have told you by now.
you(sad): That you're cursed. They didn't say how.
soren(neutral): It's quite simple. If I love someone, and I kiss them, they freeze. Not a metaphor. There's a garden of them at Winterlight. There are three. I bring them flowers. It seemed rude not to.
He says it the way your father says it's raining.
? The snow is landing in his hair and not melting.
* "Who did that to you?" {soren.t+10; soren.a+8; f.lore+1; f.soren_asked} -> c6_so_who
* Sit down beside him. Close, but not touching. {soren.a+14; soren.x+10; p.heart+1} -> c6_so_sit
* "Then don't love me. We'll just have tea." {soren.a+8; soren.x+12; soren.r+6; p.guile+1} -> c6_so_tea
== c6_so_who
soren(sad): A woman I betrayed. She was dying at the time, or something worse than dying. I've never thought it was unjust.
> She was dying. Three hundred years ago. Six Courts and an empty chair...
-> c6_so_end
== c6_so_sit
You sit. The stone's so cold that it burns. He goes absolutely still, like a man with a deer in his garden.
soren(tender): People don't, as a rule.
you(smile): I grew up beside a hedge that eats people. You're much better conversation.
-> c6_so_end
== c6_so_tea
Something happens to his mouth. It takes you a moment to recognise it as the beginning of a smile, because it looks as if it hurts.
soren(smile): Tea. Yes. I believe I can be trusted with tea.
-> c6_so_end
== c6_so_end
You stay until your fingers go numb. When you leave, he's put his own cloak around your shoulders without once letting his glove brush your skin. You notice how careful he was. You notice that you wish he hadn't been.
@set soren.x+6
-> c6_attack
== c6_attack
@clear
@bg chamber
@music battle
@fx shake
@sfx door
@place Your chamber, before dawn
The lock on your door has been broken. From the inside of the room.
A figure in a blank white mask is standing over your bed, driving a thorn as long as a sword into the pillow where your head should be.
anon: She'll have you waking or she'll have you dead. She's not particular.
? It turns.
* Step in, inside its reach. {p.fire+1; torrin.r+4; f.fought_masked}
* Throw the wine jug, then the chair, then the other chair. {p.guile+1; f.fought_masked}
* Scream for Juniper. {p.heart+1; juniper.a+6; f.jun_saved_you}
@if f.jun_saved_you
@show juniper furious
juniper(furious): GET AWAY FROM MY LADY!
Four feet of hedge-sprite hits the assassin at knee height with a copper bed-warmer.
@else
@if f.step_in
Step in. You hear it in Torrin's voice. You're inside the swing before it lands, and your knee comes up, and the mask cracks.
@else
Something connects. The mask cracks across like an egg.
@end
@end
@sfx impact
Under the mask there's nobody. Only a coat full of black petals that slide to the floor and stop moving.
@if f.jun_saved_you
juniper(cry): I was only... I was sleeping across your door. I always do. Don't be cross.
@end
You pick up what's left in the empty glove. It's a scrap of paper in a neat clerk's hand: the hour the guards change. The number of your room.
> Somebody inside wrote this. Somebody with ink on their fingers.
@set f.clue_ink
@next It's nearly morning. In four hours you'll stand in front of six thrones and ask for your sister's life. One person in that room wants you dead.
`);
