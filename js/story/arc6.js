STORY.push(String.raw`
@chapter 17|The War of Thorns|battle|Arc Six · The Final Conflict|All the songs will get it wrong. They'll say that it was glorious. They'll leave out the mud.
@bg battle pan
@music battle
@amb war
@fx embers
@wear armor
@place Thornfield, at dawn
The Briar comes first. It comes across the field like surf, and there are things running in it.
@cg battle
@sfx sword
You've got the line at your back and Torrin at your left hand. Your throat hurts already from shouting.
@if allies>=4
And they HOLD. Fire on the right, ice on the left, and the river rising up on its hind legs in the middle. When you raise your arm, the armies that swore they'd never share a road go forward together, roaring.
@set f.strong_army
@else
There aren't enough of you. Everyone can see that there aren't enough of you. They come on anyway, because you're in front.
@end
torrin: ON ME! FOR THE HEDGE-CUTTER!
@cg off
@fx shake
@sfx impact
@show ilvane furious
ilvane(furious): Look at what you've DONE. Look at my GARDEN.
Behind her the trees of Blossoms are turning. Red. Gold. Brown. For the first time in three hundred years, the leaves are coming down.
@if c.Blossoms>=2
Her own captains look at the leaves. Then, one at a time, they put up their swords. "It's autumn, Majesty," says the oldest of them, wonderingly. "I'd forgotten the smell."
@end
? She's alone, and she's still a queen, and she's crying.
* Offer her your hand. "It's only autumn. It comes back." {p.heart+1; f.ilvane_fate='spared'; auren.a+10; auren.t+8; c.Blossoms+1}
* "Take her crown. Let her keep her head." {p.guile+1; f.ilvane_fate='deposed'; auren.r+8}
* Let the Briar have her. {p.fire+1; f.ilvane_fate='dead'; auren.a-10; ignatia.r+8}
@if f.ilvane_fate=='spared'
She looks at your hand as though it were in a foreign language. Then she takes it. She weighs almost nothing. "I only wanted it to stay lovely," she says.
@end
@if f.ilvane_fate=='deposed'
The crown comes off in your hand, and petals with it. She sits down in the leaves like an old woman on a bench.
@end
@if f.ilvane_fate=='dead'
You don't have to do anything. That's the horror of it. You just don't move. The roses close, and it's very quick, and across the field a man screams for his mother.
@end
@clear
@show osric cry
@sfx thorns
Osric comes walking through the middle of it all as if it were a street. The thorns get out of his way. He's carrying something wrapped in a blanket.
osric(cry): She woke. My Merrin. She opened her eyes and asked for her supper. And then she, the Queen said it was only a loan.
@if f.osric_shame
osric(determined): You told me that you'd have asked for help. So. I'm asking. I can't save mine. But I know the way to the heart, and I'm the one thing she won't be looking at.
@set f.osric_redeemed
He turns, and he holds up his thin arms, and he says something in the old tongue. All the thorns between you and the seventh throne turn toward him instead. You don't look away. You owe him that.
@else
osric(sad): I thought that I was bargaining. All I ever did was open doors.
He sits down in the mud with the little bundle in his lap. The war goes around them both.
@end
@clear
@bg heart
@music villain
@fx embers
@place The place where the seventh throne stood
The ground splits. And up it comes, on a stair of roots, black and blooming. A chair.
-> c17_{love}
== c17_auren
@show auren determined
auren(determined): Behind me. NOW.
The spear of thorn comes out of the dark faster than thought. It isn't meant for him. He gets there first. He has always been just a second late, all his life, and this time he's early.
@set f.peril='auren'
-> c17_peril
== c17_idris
@show idris shock
idris(shock): {name}, DOWN!
The spear of thorn comes out of the dark. He's thirty feet away, and then he isn't. He folds the distance like paper. He folds himself into the space between it and you.
@set f.peril='idris'
-> c17_peril
== c17_torrin
@show torrin furious
torrin(furious): STEP IN!
The spear of thorn comes out of the dark. He doesn't pull you away from it. He steps in, the way he taught you, inside its reach, with his whole body and no shield.
@set f.peril='torrin'
-> c17_peril
== c17_soren
@show soren determined
soren(determined): Not this one. You can't have this one.
The spear of thorn comes out of the dark, and the air turns to ice in front of it, one wall, two, five. It goes through them all. And then there's only him.
@set f.peril='soren'
-> c17_peril
== c17_none
@show torrin furious
torrin(furious): {name}!
The spear of thorn comes out of the dark, and you're ready for it. You've been ready since you were twelve years old. You put up your hand.
@sfx magic
It stops. It hangs an inch from your palm, quivering. And then it turns round.
@set f.peril='none'; p.fire+1
-> c17_awaken
== c17_peril
@sfx impact
@fx flash
@clear
@music sorrow
Everything goes very quiet.
? There's one heartbeat in which something could still be done.
* Pour everything you have into him. Root, blood, summer, all of it. {p.heart+1; f.peril_try='give'} -> c17_give
* Break the tide-glass. Call the sea. [f.tideglass] {f.tideglass=false; f.love_alive; f.used_glass} -> c17_live
* Hold him. Tell him that you love him. {f.peril_try='hold'} -> c17_hold
== c17_give
@if f.love_saved && !f.weakened
You put your hands over the wound, and you open like a door. It isn't magic. It's just every morning you got up in the cold when nobody thanked you for it. It goes out of you and into him in a great green rush.
@set f.love_alive
-> c17_live
@end
@if f.love_saved && love.t>=45
You've hardly anything left. You left it on an iron scale, in the dark, for two women who weren't even your friends yet. You give him what there is. And he reaches up, and closes his hand over yours, and he PULLS. He trusts you enough to take it.
@set f.love_alive
-> c17_live
@end
You give him everything. There isn't enough. You can feel it going into him and running out again, like water into sand.
-> c17_die
== c17_hold
@if f.love_saved && (love.t>=55 || f.married)
You hold him. You say it. You say it over and over, as if it were a rope. And, out of pure, bloody-minded stubbornness, he holds on to the other end.
@set f.love_alive
-> c17_live
@end
-> c17_die
== c17_live
@if f.used_glass
@sfx magic
The glass breaks. The sea comes, in the middle of a field, a hundred miles from any shore. It comes up around you both, warm and green and salt, and it takes the thorn out of him as a mother takes out a splinter.
@end
@show love pain
@if love=='auren'
love(pain): I promised. Twice. You made me do it twice.
@end
@if love=='idris'
love(pain): I was only going to say something clever. And then I thought, no. I'd rather have breakfast.
@end
@if love=='torrin'
love(pain): Ow. OW. Who's looking after the goose?
@end
@if love=='soren'
love(pain): I'm doing the other thing. The thing you showed me. I'm TRYING to. Is this it?
@end
you(cry): You're an idiot. Stay there. Stay THERE. I'll be back.
@clear
-> c17_awaken
== c17_die
@set f.love_dead
@cg fall_{love}
@if love=='auren'
auren: It snowed. You saw it. You were there when it snowed.
His hand comes up to your face. There's gold running out from under his cuffs, out of every crack, like light under a door.
auren: Plant the tree. Be... patient. You're so bad at it.
@end
@if love=='idris'
idris: Oh. It's quiet. There's nobody... they've all sat down.
idris: I believe I could sleep. Would you mind? Just till...
You read to him. You don't have a book. You just say the names of the shelves, one after another, until his breathing stops, and then you go on until you get to the end.
@end
@if love=='torrin'
torrin: Don't you... don't you dare tell them that it was brave. Tell them... that it was a red door.
He tries to laugh. You tell him that it sticks. You tell him that you kicked it this morning. You tell him about the garden, and the goose, and what you had for supper, and at some point you're telling it to nobody.
@end
@if love=='soren'
soren: You're warm. That's what I kept trying to... You're so warm.
Around you it begins to snow, and it isn't cold at all. It's as soft as jasmine. The last flake lands on his mouth and melts, and he looks surprised.
@end
You close his eyes. Something in your chest closes with them. And something else, underneath it, opens.
@cg off
-> c17_awaken
== c17_awaken
@fx flash
@sfx reveal
@cg awaken
@music triumph
@unlock crown
You stand up.
Every thorn on Thornfield turns to face you. You can feel them, right out to the hedge at Hollowmere, every root, every bud. You've spent your entire life cutting this thing back. You've never once asked it to GROW.
Roses go up behind you like wings.
And the chair on its stair of roots waits. It has two shadows on it. One's hers. The other one's yours.
@next One queen. One heir. One throne. There's only the talking left to do.

@chapter 18|A Kingdom of Thorns|heart|Arc Six · The Final Conflict|It ends where it began: with a girl, a hedge, and somebody on the other side.
@bg heart zoom
@music villain
@amb wind
@fx petals
@wear armor
@place The seventh throne
@show thessaly smile
thessaly(smile): Look at you. You came up the stairs in armour. I came down them in silk. I should've thought of armour.
@if f.love_dead
thessaly(sad): You've lost him. I felt it. I'd have spared you that, you know. It's all that I ever wanted to spare anybody.
@end
@if f.hope_her
thessaly(sad): You said that you hadn't given up on me. I've been angry about it all night.
@end
thessaly(determined): So. Now you know what they are. You've seen it. They buried me, and then they had SUPPER. Tell me that you don't want to do it. Tell me that you don't want to pull it all down.
> The terrible thing is that I do. A little. I do.
thessaly(neutral): I'm tired, little ash. One of us has to sit in this chair. So choose.
? Everything you've been, and everybody you've loved, is standing behind you.
* "Get up, Grandmother. It's my turn." Take the Thorn Crown. {f.end='crown'} -> e_crown
* "No one sits in it." Break the throne and give the crown to all six. [allies>=3] {f.end='council'} -> e_council
* Say her name. [f.truename && f.lore>=5] {f.end='gardener'} -> e_gardener
* "Then I'll sleep. Willingly. And you'll let them ALL go, both worlds." {f.end='rootbound'} -> e_root
* Cut the root. Take Linnet and go home. {f.end='home'} -> e_home
* Strike at her heart with everything you have. {f.end='strike'} -> e_strike

== e_crown
@cg crown
@music triumph
@wear crown
@sfx bell
You climb the last three steps. She watches you do it. And then the Rootbound Queen does something that nobody has written down in any history. She moves over.
The crown isn't gold. It's a living thing, and it's sharp, and when it settles on your head, one drop of blood runs down your temple. You let it.
thessaly: It never does stop hurting.
you: No. I don't think it's supposed to.
She goes out like a long-held breath. In four hundred cradles, four hundred people open their eyes.
@if allies>=3
You're the first High Queen in three hundred years. You open the hedge on your first day. You make the six Courts plant an apple orchard on your second. By the tenth year there are children in Aurelind who don't know that there was ever a wall.
@else
You're the first High Queen in three hundred years, and nobody chose you, and they don't forget it. You rule well. You rule with one eye on the door. The thorns do as they're told, and so does everybody else, and some nights you wonder if there's a difference.
@set f.cold_crown
@end
Linnet makes you a map of it all, with the coastline finished at last. In the corner, very small, she has drawn a woman with a billhook.
-> e_love
== e_council
@cg council
@music triumph
@wear blossom
@sfx bell
You take the crown off the arm of the chair. You break it over your knee. It takes three goes. Somebody in the ranks starts to laugh, and then an entire army is laughing.
you: There. That's one each. If any of you ever wants to wear the whole thing, you'll have to talk the other five into it. Good luck.
Thessaly looks at the six pieces for a long time. "I never thought of that," she says at last, wonderingly. "I just wanted to be let in the ROOM." She puts out her hand to touch your cheek, and it's only rose petals by the time it gets there.
The sleepers wake. The Concord meets again in the spring, a real spring, with mud in it. There are seven chairs. The seventh is for Hollowmere. Hettie sits in it. She brings her own cushion, and she's already made Ignatia apologise twice.
-> e_love
== e_gardener
@music sorrow
@fx none
You don't raise your hand. You hum.
you: "Sleep, my thorn, and sleep, my rose. Sleep till someone kind comes by..."
@show thessaly shock
thessaly(shock): Don't. Where did you... Don't.
you: "...and wake for no one but the one who knows." It was never a lullaby. It was a message. He taught it to the baby, and the baby taught it to hers, and they've been passing it down for three hundred years, so that someone could bring it back to you.
@sfx reveal
you(cry): Ysmay.
The heart stops.
@show thessaly cry
thessaly(cry): He... he couldn't say the long one.
you(tender): He had a dreadful accent.
thessaly(cry): He had a DREADFUL accent.
@fx flash
@cg gardener
@music triumph
@sfx magic
And the most feared thing in the history of the world puts her hands over her face and sobs, like a girl who dressed up for a party and has waited all this time for somebody to come and say that it was a mistake, and take her home.
All across Aurelind, the thorns let go. They let go, and they flower. White. Every one.
You walk her up the stairs. It takes a while. She's forgotten the sky, and she needs to stop and look at it. It's grey. It smells like snow.
ysmay: Is it always this big?
you: Every day.
The Courts hold a trial, and she comes to it, and it's the six of them who stand in the dock. Afterwards she asks for a small garden and nobody's title. Your father gets on with her wonderfully. She never minds what name he calls her by.
@set f.true_secret
-> e_love
== e_root
@cg rootbound
@music villain
@sfx heartbeat
thessaly: ...You'd do that? You're sure? Nobody's making you?
you: Nobody's making me. That's the difference.
You sit down on the throne. The roots come up over your boots like a blanket. It doesn't hurt. You're very tired. You've been tired since you were twelve.
In Hollowmere, Linnet Ashby sits straight up in bed and says, "What have you DONE?"
They all wake. Every one. The hedge comes down between the worlds as if it had never been, and Thessaly walks out into the snow and keeps on walking, and nobody ever sees her again. And in the middle of a green field there's a single great thorn tree, with a woman asleep at the heart of it. It blooms all year round.
@if love!='none' && f.love_alive
Somebody comes every evening and sits down with his back against it. He talks. He tells you about his day. He's quite sure that you can hear.
You can.
@end
Every child in both countries knows the rhyme. "Sleep, my thorn, and sleep, my rose. Sleep till someone kind comes by."
You're not afraid. You've got a very stubborn sister.
@ending rootbound
== e_home
@sfx sword
@fx flash
You lift the old billhook of your own voice, and you say to every root in the world: LET GO OF HER.
And you cut. Not Thessaly. Not the throne. Just the one thin living thread that ties this place to you.
thessaly(sad): You'd leave it? All of it? You'd leave them to it?
you(tender): I came for my sister. I've cut other people's hedges my whole life. They can cut their own.
@show thessaly smile
And to your surprise, she laughs. It's a real laugh, rusty and delighted. "Oh, GOOD for you," says the Rootbound Queen. "I wish to God I'd thought of it."
@clear
@cg home
@music hearth
@wear village
@fx petals
The lamp's still in the window.
Linnet meets you at the gate, with roses falling out of her hair. She missed the ship. The captain waited. He said that he'd never been so shouted at by a baker in his life.
@if f.promise_home
"You're late for the thaw-feast," says your father, and he looks up, and his eyes are clear. "But you did promise."
@end
@if f.honest_home
"You said that you didn't know," says your father. "I thought, that's my honest girl. I'll put the kettle on regardless."
@end
Behind you the Briar has gone thin and brown and ordinary. It's just a hedge. You'll never get back through. On quiet nights, in the spring, you go and stand beside it and listen.
@if love!='none' && f.love_alive && love.t>=40
-> e_follow
@end
@ending home
== e_follow
And on the first warm evening in April, somebody on the other side swears, trips, and falls out of it at your feet, covered in twigs.
@clear
@bg village
@show love blush
@if love=='auren'
love(blush): I gave it up. The crown. Celandine wanted it a good deal more than I did. I've brought an apple tree. Do you... is there a south wall?
@end
@if love=='idris'
love(blush): I grew up in that cottage there. The one with the crooked chimney. I thought I'd come and see whether it was still crooked. I can't fold distances any more. I had to WALK. It was appalling.
@end
@if love=='torrin'
love(blush): I'm looking for some work. I'm no carpenter. But I hear that somebody wants a door hung badly.
@end
@if love=='soren'
love(blush): I'm told it's customary to bring something. I've brought tea. And I seem to be mortal. Is it always this LOUD? I love it. I love it.
@end
-> e_love
== e_strike
@sfx sword
@fx shake
@music battle
@if allies>=4 || (allies>=3 && p.fire>=8)
You throw it all at her. The fire and the frost and the tide and the dark, eight thousand voices, and your own on top. And she's three hundred years old and so tired, and it's enough.
@if love!='none' && f.love_alive
But she isn't the only one in reach. There's a last thorn. There always is. And he's already hurt, and he sees it before you do.
@set f.love_alive=false; f.love_dead
-> e_strike_fall
@end
-> e_strike_win
@else
You throw it all at her. It isn't enough.
You feel the exact moment that it isn't enough.
-> e_ruin
@end
== e_strike_fall
@cg fall_{love}
@music sorrow
You win the war. They'll sing about it for a thousand years. You kneel in the petals with his head in your lap, and you can't hear any of it.
-> e_strike_win
== e_strike_win
@cg off
@bg dawn
@music sorrow
The sleepers wake. Some of them. The heart screamed when it died, and not every voice that screamed with it was hers.
Linnet opens her eyes. Linnet does. You hold on to that. The Courts swear friendship over the grave of a woman whom they murdered twice. When they offer you a chair, you tell them where to put it.
@if f.love_dead
-> e_love
@end
@ending victory
== e_ruin
@cg ruin
@fx none
She doesn't gloat. That's what you'll remember, for as long as there's a you to do it. She just looks sad.
thessaly: I did ask you nicely.
And then she stands up. And it all goes, quite gently, from the edges inward. The library. The springs. The whales. Four hundred names that only one man knew. It goes like a map being folded smaller and smaller and smaller.
In the place where the Courts used to be, there's a field of black roses. There's one person standing in it. She's wearing somebody else's armour. In a while, she picks up a billhook and she starts to cut.
Nine feet a night. You've always measured it.
@ending ruin

== e_love
@if love!='none' && f.love_dead
-> e_tragic
@end
@if love!='none' && f.love_alive && f.end!='rootbound' && love.a>=40 && love.t>=30
-> e_true
@end
@if f.true_secret
@ending gardener
@end
@if f.end=='crown'
@ending crown
@end
@if f.end=='council'
@ending council
@end
@ending home
== e_tragic
@clear
@cg off
@bg dawn
@music sorrow
@fx petals
@wear village
@place One year later
@if love=='auren'
There's an apple tree against a south wall. This year, after a hard winter, it has one blossom. You sit beside it all day. You're extremely patient.
@end
@if love=='idris'
You climb the four hundred and twelve steps, and light the first lantern of the year, and sit down in his chair. You've got to the letter G. His shadow lies down across your feet like a dog. It didn't go when he went. It's waiting for you to finish.
@end
@if love=='torrin'
It's a badly built little house. The door's red, and it sticks. You kick it every morning. The goose has outlived three foxes and a bishop.
@end
@if love=='soren'
There are four figures in the garden at Winterlight now, but only three of them are ice. The fourth's just a stone, with his name on it, and jasmine. It rains there. It rains there all the time, warm as breath, and everything's growing.
@end
You loved somebody. It was the bravest thing that you did in the whole war, and nobody's ever going to write a song about it. So you hum one. You make the words up as you go.
@ending tragic
== e_true
@clear
@cg off
@wear {lovegown}
@bg dawn
@music romance
@fx petals
@place One year later
@if love=='auren'
@show auren joy
It's the first frost. All over what used to be the Court of Spring, people are standing in their gardens in their nightclothes, watching their breath.
auren(joy): It's got a BUD on it! {name}! The tree! It had its horrible winter, and it's got a BUD!
He sleeps eight hours a night now. The cracks have never gone. You've got used to them. In the mornings, when the sun comes in, they light up the ceiling.
auren(tender): I had four drafts of this. One of them rhymes. Will you?
@end
@if love=='idris'
@show idris tender
The King of Dusk has taken to going to bed at nine o'clock. It's caused a constitutional crisis. He's never been happier.
idris(smirk): I told the council that I'm a foundling from Hollowmere with no right to the throne whatever. They said, "Yes, we know, sit down, there's a drainage bill." Three hundred YEARS, {name}.
idris(tender): I've been asleep since the harvest, more or less. I thought that I should wake up properly to ask you this.
@end
@if love=='torrin'
@show torrin blush
The door sticks. The roof leaks. The goose has a cottage of her own.
torrin(joy): I planted flowers! I don't know what they are. I think that one's a cabbage.
@if f.married
torrin(tender): I know we did it already. But the cook was drunk, and I'd like to say it again where your da can hear it.
@else
torrin(blush): I had a speech. It was mostly the goose's idea. Will you have me, lass? For good?
@end
@end
@if love=='soren'
@show soren joy
In the garden at Winterlight, on the first warm day in three hundred years, a girl with a book drips, and sneezes, and says, "What's brown and sticky?"
soren(cry): A stick. Oh, Wynn. It's a STICK.
All three of them. You broke the curse, and it broke all the way down. He's introduced you to Isaura four times. He keeps forgetting that he's done it. He keeps having to go and hold on to the wall.
soren(tender): I have an unreasonable number of years left. I'd like to be warm in all of them. Would you mind very much?
@end
? You've had a great many choices to make this year. This one takes no time at all.
* "Yes." {love.a+10}
* "Ask me again. I liked it." {love.x+10}
* Kiss him, in front of absolutely everyone. {love.x+10; p.fire+1}
@cg love_{love}
@sfx bell
@music triumph
Somewhere a bell is ringing. Somewhere Linnet's shouting something rude from the rigging of a ship. The hedge at the end of the lane is only a hedge, and there's a gate in it, and the gate is open.
You came through the thorns to bring somebody home. It turns out that it was you.
@ending love_{love}
`);
