import{n as e}from"./random.js";import{r as t}from"./strings.js";import{C as n,D as r,E as i,Fn as a,In as o,Mn as s,Pn as c,Rn as l,S as u,Vn as d,w as f}from"./ground.js";import{d as p,h as m,t as h}from"./art.js";import{_ as g,c as _,o as v,p as y,s as b,t as x,u as S}from"./pen.js";import{i as C}from"./kept.js";var w={en:{title:`LOST`,if:`If found: `,strip:`No. 7`,share:`LOST: {name}. Last seen on this poster.`,first:`
[sent:milk !gave #errand] Sent out for milk.
[sent:milk !gave #errand] Sent out for milk. Only milk.
[sent:milk !gave #errand] It was one pint of milk.
[sent:milk !gave #errand] Went for milk. We take our tea black now.
[sent:milk !gave #errand] Went out for milk. The shop is next door.
[sent:pate !gave #errand] Sent out for liver pâté.
[sent:bread !gave #errand] Sent out for bread. The good kind.
[sent:pencil !gave #errand] Sent out for one red pencil.
[sent:bulb !gave #errand] Sent out for a light bulb. In the dark.
[sent:postcard !gave #errand] Sent out for a postcard. Nothing has come.
[gave:milk #errand] The milk got home. Alone.
[gave:bread #errand] The bread got home. Alone.
[gave:pate #errand] The liver pâté got home. Alone.
[gave !gave:milk !gave:bread !gave:pate #errand] The shopping got home. Alone.
[gave #errand] Dropped off the shopping. Kept walking.
[#said] Said "two minutes". Did not say which.
[#said] Said "I know a shortcut".
[#said] Said "don't wait up". We are up.
[#said] Last words: "I can see the house from here."
[#said] Last words: "How hard can it be?"
[!door #said] Said "I'm nearly there". Every time.
[#key] Has a key. The key was never the problem.
[] Has not noticed being lost.
[] Not lost. Just somewhere else.
[] Thinks it is the house that is lost.
[] Comes when called. Then goes past.
[] Friendly. Will talk to anything.
[] Dinner was at seven. So were we.
[] We rang. The phone is on our table.
[] Left the house at a normal speed.
[] Went out for some air. Took all of it.
[] Was here a minute ago.
[!shoes #shoe] Wearing one shoe. We have the other one.
[!shoes #shoe] One shoe, one sock, no plan.
[shoes #shoe] Left with both shoes on, for once.
[door #doors] Came straight home. And straight past.
[door !doors2 #doors] Was home for a moment. Just the one.
[doors2 !doors3 #doors] Has been home twice tonight.
[doors3 #doors] Has been home {doors} times tonight.
[near #doors] Was {cm} cm from the door. We saw it.
[gag:spoon #key] Took a spoon. The key is still here.
[gag:doormat] Left with our doormat.
[gag:withThePost] Came with the post. Left with the post.
[gag:straightThrough #doors] In at the front, out at the back.
[gag:goodEvening] Said good evening to us. And left.
[gag:lace] Tied our shoelace to a lamp post.
[gag:birdBox] Tried to move in with some birds.
[gag:highDoor] Rang twice. Did not wait.
[gag:houseHasIt #hic] Gave us the hiccups. And left.
[gag:turnsRound] We only turned round for a second.
[gag:overRoof #doors] Went over the roof. There is a door.
[gag:otherSide] Was behind the tree. So were we.
[soon #time] Went out {t} seconds ago.
[long #time] Gone for {t} seconds. Long ones.
[far] Took the long way home. Is still taking it.
[big #hic] That noise earlier was a hiccup.
[hic20 #hic] {hic} hiccups so far. We are counting.
[water #hic] Has had a glass of water. It didn't help.
[boo #hic] Had no hiccups for four seconds.
[saved !by:washing] Had a packed lunch. Landed on it.
[night2 #time] Went out yesterday. For two minutes.
`,middle:`
[by:bin] Last seen {n} m past the front door, / in a long talk with a bin.
[by:bin] Last seen beside a bin. / The bin would like to go home too.
[by:bin] Walked {n} m too far to meet a bin. / They are very close now.
[by:bin] There was one bin on the whole street. / It took {n} m to find it.
[by:bin] Got {n} m. Then there was a bin. / The bin had been there all day.
[by:lamp] Held up by a lamp post, {n} m too far. / It was worried too.
[by:lamp] A lamp post bent down to help. / It did not help.
[by:lamp] Last seen {n} m from here, under a lamp. / So it wasn't too dark.
[by:lamp] Did not look up. / The lamp post did not look down.
[by:washing] Last seen in wet sheets, {n} m too far. / They are not our sheets.
[by:washing] Walked into somebody's washing. / Has not come out the other side.
[by:washing] Found some trousers {n} m from here. / They fit. That is all we know.
[by:bikes] Touched one bicycle. / There were six.
[by:bikes] Parked {n} m past the front door, / between six bicycles. Not locked.
[by:bikes] Last seen with six bicycles. / Has never owned a bicycle.
[by:hammock] Last seen {n} m too far, with Preben. / Preben was asleep. Was.
[by:hammock] Woke a man called Preben. / They are getting on very well.
[by:hammock] Somebody woke Preben. / We are not naming names. See above.
[by:undrawn] Is on the way out of the picture. / The hat would rather stay.
[by:undrawn] There was a hole in the road at {n} m. / It is taken now.
[by:undrawn] The pavement stopped at {n} m. / Somebody didn't.
[by:cone] The hat ran into family, {n} m from here. / These things take time.
[by:cone] At a family party, {n} m too far. / It is not our family. They are cones.
[by:cone cones #hic] Gave a traffic cone the hiccups. / The cone gave them back.
[by:barrier] The road is closed at {n} m. / This has now been tested.
[by:barrier] Stopped to look at the roadworks. / Is part of them now.
[by:barrier] Walked into some roadworks at {n} m. / The roadworks were there first.
[by:crossout] Walked into a mistake, {n} m too far. / It was not one of ours.
[by:crossout] Last seen {n} m from here, with a horse. / Somebody has crossed out the horse.
[by:ducks] Joined a row of ducks. / Is not very good at it.
[by:ducks] Gave way to some ducks at {n} m. / They are still going by.
[by:ducks] Sat down {n} m past the front door. / The ducks are walking round.
[pic:belly belly] Crossed something tall, stomach first. / Says that was the plan.
[belly] Got over the hard part. / Mainly with the buttons.
[pic:waltz waltz] Last seen dancing with a jogger. / The jogger was only trying to get past.
[waltz] Had one waltz on the pavement. / There was no music.
[look] Walked straight over a hole. / Nobody has mentioned it.
[duckling] Jumped a whole family of ducks. / The ducks were not consulted.
[ear] Hiccuped in the ear of a lamp post. / It says it is fine. Very loudly.
[by:jogger] Met somebody out running, {n} m too far. / Only one of them meant to be there.
[by:jogger] Somebody said good morning. / It was a bit early for that.
[by:jogger] Came into contact with exercise. / It was over quickly.
[by:sprinkler] Slipped where the lawn was being watered. / The lawn is plastic.
[by:sprinkler] Last seen {n} m from home, freshly watered. / Has not grown.
[by:cat] Fell over a cat, {n} m from home. / The cat slept through it.
[by:cat] Last seen beside a cat. / The cat says they have never met.
[word] Walked into a word, {n} m from here. / It was spelt right, too.
[pic:bed] Has a perfectly good bed at home. / This one is Preben's.
[pic:bed] Last seen in a hammock. / There was already somebody in it.
[pic:hats] Went out with one hat. / Has been seen with {hats}.
[pic:hats] The other hats are not ours. / We only have the one hook.
[pic:hats] Has started collecting hats. / We don't know who to ring about that.
[pic:horse] Last seen on a horse, facing backwards. / We do not have a horse.
[pic:door] This was {now} cm from the door. / We had the light on and everything.
[pic:door] This is as close as it got. / We had already put the kettle on.
[pic:door] Here you can see the door. / From here it goes wrong. {n} m wrong.
[pic:door] The key was {now} cm from the lock. / Then came the hiccup.
[pic:lids] Is getting home by bin. / {lids} so far, without touching the ground.
[pic:lids] The pavement was free. / Somebody preferred the bins.
[pic:big #hic] This is a hiccup. You may have heard it. / They heard it {n} m from here.
[pic:big] Was on the pavement a second ago. / Will be back on it in a second.
[pic:big] Easy to find. / Listen. Then look up.
[pic:ducks] The ducks looked up. / They have seen a lot. Not this.
[pic:ducks] Some ducks were crossing the road. / Somebody was crossing the ducks.
[pic:friend] Preben came along, to help. / Preben is asleep, and is doing better.
[pic:friend] The one with the beard is Preben. / He is asleep. He knows the way.
[pic:hand] Somebody drew a door, to help. / It was nearly a good idea.
[pic:moon] Last seen in front of the moon. / The moon had come down to look.
[left pic:fall] Sat down {left} m before the door. / We could see each other.
[doors3 #doors] Passes by twice a minute. / We have stopped waving.
[near !pic:door #doors] Was {cm} cm from the door. / Is now {n} m from the door.
[door !pic:door #doors] Walked {n} m past the right house. / It was the one with the light on.
[startle !by:lamp] A lamp post got a fright on the way. / It would like an apology.
[bikes !by:bikes] Six bicycles fell over on the way. / We are not saying anything.
[record] {n} m. Further than ever. / We don't know whether to clap.
[slip #hic] Tried to hold in a hiccup. / The neighbours heard how that went.
[kind:trip pic:fall] Last seen {n} m from here. Asleep. / Please walk past quietly.
[!pic:door] The house is {n} m back. / We have tried shouting.
[!pic:door] Was meant to stop at number 7. / Is {n} m into the other numbers.
[!pic:door] Every time we look, it is further. / At the moment it is {n} m.
`,found:`
[sent:milk !gave:milk =sent:milk] keep them. Bring the milk.
[empty sent:milk =sent:milk] bring milk. You're out anyway.
[empty sent:milk =sent:milk] look under the hat for milk.
[empty sent:milk] ask about the milk.
[empty] don't mention the shopping.
[has:milk] milk first. Then the rest.
[has:milk] the milk goes in the fridge.
[has:bread] keep them. Bring the bread.
[has:pate] keep them. Bring the liver pâté.
[has:pencil] hands off the red pencil.
[has:bulb] careful. There is a light bulb.
[has:postcard] the address is on the postcard.
[gave:milk =gave:milk] no hurry. We have the milk.
[gave =gave] no hurry. We have the shopping.
[!pic:door] turn round. Push gently.
[] turn round once. Not twice.
[] point at number 7.
[] keep upright.
[] wipe feet and return.
[] say that we're not angry.
[] stay there. We are hopping over.
[] we're the one with the light on.
[] go left, then stop. Then stop.
[] one holds the door. One pushes.
[] please do not feed. There's dinner.
[] keep warm. Do not shake.
[] don't ask. We already did.
[!boo #hic] say boo.
[!boo #hic] don't say boo. We've tried.
[#hic] hold your breath. Both of you.
[!shoes #shoe] we have the other shoe.
[=gag:doormat] we'd like the doormat back.
[=gag:spoon] bring the spoon as well.
[=gag:withThePost] fits through the letter box.
[=gag:highDoor] ring once. Then wait.
[=gag:birdBox] the birds would like some sleep.
[=gag:overRoof] use the door this time.
[=gag:lace] bring scissors.
[=door] stop at the door. Not after.
[=near] it was only {cm} cm.
[=pic:door] a little further. Then stop.
[=by:bin] the bin stays there.
[=by:bin] one of them is a bin. Not that one.
[=by:lamp] be nice to the lamp post.
[=by:washing] the trousers are not ours.
[=by:bikes] ring once.
[=by:hammock] do not wake Preben again.
[=pic:bed] do not wake Preben.
[=by:undrawn] bring a rope.
[=by:undrawn] pull. The hat comes off.
[=by:cone] the one with legs is ours.
[=by:barrier] dig carefully.
[=by:crossout] the horse is not ours.
[=pic:horse] we'd like to meet the horse.
[=by:ducks] count the ducks first.
[=belly] this side up.
[=waltz] the next dance is ours.
[=look] do not say "hole".
[=duckling] the ducks have questions.
[=ear] say sorry. In its other ear.
[=by:jogger] walk. Don't run.
[=by:sprinkler] wait until the water stops.
[=by:cat] don't feed the cat.
[=word] read it aloud.
[=pic:hats] one hat is enough.
[=pic:lids] don't clap. It only gets worse.
[=pic:big] wait underneath.
[=pic:friend] bring both. Quietly.
[=startle] say sorry to the lamp post.
[=water #hic] no more water, thank you.
[left =left] it only needs a little push.
[night2 #time] it's tomorrow. Break it gently.
[place:5] there is breakfast.
`,whole:`
[tonight:moon] There was one witness. The moon. / It came down to have a better look. / Now it has the hiccups too. / the moon goes back up.
[tonight:moon] The moon was asked to keep an eye out. / It kept both of them out. / Neither of them was on the road. / look up. Say thank you.
[tonight:other door] Two of them went out tonight. / One was upside down. That one got home. / Ours is {n} m too far. / this way up.
[tonight:other door] The other one out tonight got home. / Upside down, and still home first. / Ours is {n} m too far. / this way up.
[tonight:other !door] There are two of them out tonight. / One is upside down. / We are fairly sure ours is the other one. / this way up.
[tonight:snow] There were footprints in the snow. / One shoe, one sock, for {n} m. / Then one whole person. / shake off the snow. Bring in.
[tonight:snow door] We followed the tracks in the snow. / They go right up to our door. / Then they go over us. / dry before use.
[tonight:turned] Went the other way tonight. / It turns out we are not there either. / Not for the first {n} m. / no, the other other way.
[tonight:swapped] Is at home, for once. / It is the house that is out. / Last seen {n} m from here, on one shoe. / the house. It says 7 on it.
[tonight:none] Had no hiccups. Walked straight home. / It was the wrong home. / Preben says it was a nice visit. / it's one door along.
[tonight:dark] There has been a power cut. / We heard a hiccup. Then a bump. / Then "sorry". / feel for the hat.
[tonight:dark] This was written in the dark. / We hope it is the right way up. / Last heard {n} m from here. / say something. So will we.
[tonight:bed] The artist has gone to bed. / This is as far as the picture got. / The rest of the way is {n} m. / draw a line home.
[tonight:glasses] Found some glasses and put them on. / Now there are two of everything. / Both of them are {n} m too far. / we only need one back.
[tonight:tidy] Somebody has tidied up. / Everything is back where it belongs. / One thing is {n} m from where it belongs. / put back.
[tonight:hush woken] Please read this quietly. / They had only just gone to sleep. / {woken} of them are up again. / shh.
[tonight:hush !woken] Please read this quietly. / They have only just gone to sleep. / One of them on the pavement. {n} m off. / shh.
[tonight:birthday] The hat had a birthday party. / It was only going to be close family. / Now there are {hats} hats, and nobody will leave. / save us some cake.
[tonight:ducks] The ducks are moving house. / Somebody offered to help carry. / The ducks have arrived. {n} m ago. / look between the ducks.
[tonight:morning] It is morning already. / We kept dinner warm. Now it's breakfast. / Last seen {n} m from the table. / two eggs. Ask how.
[tonight:laundry] Washing day. Everything is out. / So is one of us. {n} m out. / Only one sock came back. / hang up to dry.
[tonight:glasswater water] Everybody put out a glass of water. / It was kindly meant. / It is louder now, and {n} m away. / thank you. No more water.
[tonight:digging] They are digging up the street. / They do not know why. / Somebody went to ask. That was {n} m ago. / look down first.
[tonight:hurry] No time to write much. / Went out. Went past. {n} m. / We have to run, there's only one sho / plea
[tonight:bins] Somebody put the bins out early. / One of us never came back in. / {n} m of bins. We have looked in most. / it's the one with the hat.
[tonight:family] Preben has family staying. / They have counted. There's one too many. / {n} m too far, and sound asleep. / Preben says one more is fine.
[tonight:turned] Turned round and went the other way. / That made it {n} m too far / in a completely new direction. / turn round. No, not like that.
[tonight:swapped] Put the kettle on and waited by the door. / The house never came home. / It was seen {n} m too far. Hopping. / it is red, and it worries.
[tonight:none] No hiccups tonight. We were so happy. / The key went in. The door opened. / It was Preben's door. / one door along, please.
[tonight:dark empty sent:milk] Power cut. Nobody can see a thing. / That has never made a difference before. / It sounds like {n} m from here. / bring a candle. And milk.
[tonight:bed] There was going to be a picture here. / Then the artist went to bed. / So would we, if everybody were home. / good night.
[tonight:glasses] Somebody has lost a pair of glasses. / Somebody has found them. / Now somebody is {n} m too far. / the glasses are not ours.
[tonight:tidy] The whole street has been tidied. / We know where everything is now. / Nearly everything. / second shelf, on the left.
[tonight:hush woken] This poster is whispering. / The hiccups were not. / {woken} windows have their light on now. / tiptoe.
[tonight:birthday hats3] Went to a birthday party for a hat. / Left with {hats} hats. / Nobody has asked for them back. / you may keep one.
[tonight:ducks] The ducks are moving. All of them. / Somebody held the door for them. / That was {n} m ago. / the ducks say thank you.
[tonight:morning !shoes] Good morning. / Went out last night. Still going. / {n} m too far, in yesterday's sock. / good morning.
[tonight:laundry] We have washed everything we could find. / We could not find everybody. / Try the line {n} m from here. / 40 degrees. Do not spin.
[tonight:glasswater water] The street has tried water. / Then it tried more water. / The hiccup is {n} m away, and doing well. / try giving it a fright.
[tonight:digging by:undrawn] The street is full of holes tonight. / We have looked down most of them. / One of them hiccuped. / bring a ladder.
[tonight:hurry] The house has a lot on tonight. / This poster took four seconds. / The walk took {t}. We counted. / quickly, please.
[tonight:bins] The bins go out tomorrow. / Somebody went to make sure. / Is {n} m past sure by now. / not for collection.
[tonight:family] Preben's whole family is here tonight. / They are all asleep in the street. / One of them is not a Preben. / wake the one with the cone.
[pic:horse] Has found other transport. / It was crossed out, so nobody was using it. / Last seen facing the wrong way. / let the horse decide.
[pic:friend] Preben walks in his sleep. / Somebody went with him, wide awake. / Only one of them found the door. / ask Preben the way.
[pic:hand] We had a door ready. / The artist drew one that was closer. / You can't argue with that. / not that door.
[night2 !evening] This is the second night. / We have turned the light off and on again. / You can't see it from {n} m. / start walking. We'll meet you.
[pic:horse] Left on a horse. Facing backwards. / The horse had been crossed out. / They both looked very happy. / keep the horse.
[pic:friend] Preben went along, to be on the safe side. / Preben was asleep the whole way. / Preben is home. / try it with eyes shut.
[pic:hand] Somebody drew us a door. / It was a very good door. / It led {n} m too far. / use the other door.
[night2 !evening] Went out yesterday evening. / We have put up a new poster. / Only the number is new: {n} m. / it is tomorrow. Break it gently.
`,notes:`
[] nice hat
[] seen. said hello
[] that's my wall
[] is this still going on?
[] it's a good picture
[] not me – the bin
[!shoes #shoe] what about the shoe?
[] which way?
[] tried the door?
[] we know that hiccup
[] hi from Preben
[by:lamp] sorry – the lamp post
[by:ducks] quack
[by:bikes] whose bike is this?
[] good luck
[door] past me too. twice
[doors2] again?
`},da:{title:`SAVNET`,if:`Ved fund: `,strip:`Nr. 7`,share:`SAVNET: {name}. Sidst set på dette opslag.`,first:`
[sent:milk !gave #errand] Skulle bare hente mælk.
[sent:milk !gave #errand] Gik efter mælk. Butikken er på hjørnet.
[sent:milk !gave #errand] Der stod kun mælk på sedlen.
[sent:milk !gave #errand] Det var én liter mælk.
[sent:milk !gave #errand] Skulle hente mælk. Vi drikker sort kaffe nu.
[sent:pate !gave #errand] Skulle bare hente leverpostej.
[sent:pate !gave #errand] Leverpostejen er heller ikke set.
[sent:bread !gave #errand] Skulle hente brød. Det gode.
[sent:pencil !gave #errand] Skulle hente én rød blyant.
[sent:bulb !gave #errand] Gik ud efter en pære. I mørke.
[sent:postcard !gave #errand] Skulle hente et postkort. Vi har intet hørt.
[gave:milk #errand] Mælken kom hjem. Alene.
[gave:bread #errand] Brødet kom hjem. Alene.
[gave:pate #errand] Leverpostejen kom hjem. Alene.
[gave !gave:milk !gave:bread !gave:pate #errand] Varerne kom hjem. Kun varerne.
[gave #errand] Afleverede varerne og gik igen.
[#said] Sagde: "Vi ses om lidt." Det er længe siden.
[#said] Sagde: "To minutter." Sagde ikke hvornår.
[#said] Sagde: "Jeg kender en smutvej."
[#said] Sagde: "I skal ikke vente på mig." Vi venter.
[#said] Skrev "på vej". Det passede jo også.
[#said] Sidste ord: "Jeg kan se huset herfra."
[#said] Sidste ord: "Det er lige om hjørnet."
[!door #said] Er "lige på trapperne". Hvilke trapper?
[#said] Kan godt selv finde hjem. Siges det.
[#key] Har nøglen. Nøglen er ikke problemet.
[] Er ikke væk. Bare et andet sted.
[] Ved det ikke selv endnu.
[] Mener selv, at det er huset, der er væk.
[] Kommer, når man kalder. Og går forbi.
[] Meget social. Også over for skraldespande.
[] Maden stod klar klokken syv.
[] Tager ikke telefonen. Vi har den her.
[] Gik hjemmefra i pæn stil.
[] Skulle bare have lidt luft. Fik rigeligt.
[] Var her for lidt siden.
[!shoes #shoe] Har én sko på. Vi har den anden.
[!shoes #shoe] Kendetegn: en sko, en sok, godt humør.
[shoes #shoe] Har for en gangs skyld begge sko på.
[door #doors] Gik lige hjem. Og lige forbi.
[door !doors2 #doors] Var hjemme et øjeblik. Et meget lille et.
[doors2 !doors3 #doors] Har været hjemme to gange i aften.
[doors3 #doors] Har været hjemme {doors} gange i aften.
[near #doors] Var {cm} cm fra døren. Vi så det godt.
[gag:spoon #key] Tog en ske med. Nøglen ligger her.
[gag:doormat] Har taget dørmåtten med.
[gag:withThePost] Kom med posten. Gik med posten.
[gag:straightThrough #doors] Ind ad fordøren, ud ad bagdøren.
[gag:goodEvening] Hilste pænt på os. Og gik videre.
[gag:lace] Bandt os til en lygtepæl. Venligt ment.
[gag:birdBox] Prøvede at låse sig ind i en fuglekasse.
[gag:highDoor] Ringede på to gange. Og var væk.
[gag:houseHasIt #hic] Gav os hikke og gik.
[gag:turnsRound] Vi vendte os kun om et øjeblik.
[gag:overRoof #doors] Gik over taget. Vi har en dør.
[gag:otherSide] Stod bag træet. Det gjorde vi også.
[soon #time] Gik for {t} sekunder siden.
[long #time] Har været væk i {t} sekunder. Lange nogen.
[far] Tog den lange vej hjem. Er i gang endnu.
[far] Går lange ture. Det vidste vi ikke.
[big #hic] Braget i aften var et hik.
[hic20 #hic] {hic} hik indtil videre. Vi fører regnskab.
[water #hic] Har fået et glas vand. Det gik ikke over.
[boo #hic] Var rask i fire sekunder.
[saved !by:washing] Havde madpakke med. Landede på den.
[night2 #time] Gik i går. Bare to minutter.
`,middle:`
[by:bin] Set {n} m forbi hoveddøren, / i dyb samtale med en skraldespand.
[by:bin] Er faldet til ved en skraldespand / {n} m herfra.
[by:bin] Mødte en skraldespand {n} m henne. / De er blevet tætte.
[by:bin] Der stod én skraldespand på hele vejen. / Den blev fundet efter {n} m.
[by:bin] Kom {n} m. Så stod der en skraldespand. / Den havde stået der hele dagen.
[by:lamp] En lygtepæl bøjede sig ned for at hjælpe. / Det hjalp ikke.
[by:lamp] Så lyset efter {n} m. / Det sad på en lygtepæl.
[by:lamp] Set {n} m herfra, lige under en lygte. / Så det var ikke mørkets skyld.
[by:lamp] Blev holdt tilbage af en lygtepæl. / Den var også bekymret.
[by:washing] Hænger til tørre {n} m herfra. / Det er ikke vores snor.
[by:washing] Gik ind i naboens vasketøj. / Er ikke kommet ud på den anden side.
[by:washing] Fandt et par bukser {n} m herfra. / De passer. Mere ved vi ikke.
[by:bikes] Rørte ved én cykel. / Der stod seks.
[by:bikes] Parkeret {n} m forbi hoveddøren, / mellem seks cykler. Ikke låst.
[by:bikes] Væltede én cykel {n} m herfra. / De andre fem ville ikke stå alene.
[by:hammock] Set hos Preben, {n} m herfra. / Preben sov. Det gør han ikke mere.
[by:hammock] Har vækket en mand, der hedder Preben. / De hygger sig allerede.
[by:hammock] Nogen har vækket Preben. / Vi nævner ingen navne. Se ovenfor.
[by:undrawn] Er på vej ud af billedet. / Hatten vil helst blive.
[by:undrawn] Der var et hul i fortovet efter {n} m. / Det er optaget nu.
[by:undrawn] Fortovet holdt op efter {n} m. / Det gjorde en af os ikke.
[by:cone] Hatten mødte noget familie efter {n} m. / Den slags trækker ud.
[by:cone] Er til familiefest {n} m herfra. / Det er ikke vores familie. Det er kegler.
[by:cone cones #hic] Gav en kegle hikke. / Den gav igen.
[by:barrier] Vejen er spærret efter {n} m. / Det er nu blevet undersøgt.
[by:barrier] Ville bare lige se på vejarbejdet. / Er nu en del af det.
[by:barrier] Gik ind i et vejarbejde {n} m herfra. / Vejarbejdet var der først.
[by:crossout] Gik ind i en fejl efter {n} m. / Det var ikke en af vores.
[by:crossout] Set {n} m herfra med en hest. / Nogen har streget hesten over.
[by:ducks] Går bagerst i en række ænder. / Men ikke i takt.
[by:ducks] Holdt tilbage for nogle ænder {n} m henne. / De er ikke færdige endnu.
[by:ducks] Satte sig {n} m forbi hoveddøren. / Ænderne går udenom.
[pic:belly belly] Kom over noget højt. På maven. / Siger, at det var meningen.
[belly] Tog det sidste høje med knapperne først. / Vi mangler to knapper.
[pic:waltz waltz] Sidst set i vals med en motionist. / Motionisten ville egentlig bare forbi.
[waltz] Fik en enkelt vals på fortovet. / Der var ingen musik.
[look] Gik lige hen over et hul. / Vi har ikke sagt noget.
[duckling] Sprang over en hel andefamilie. / Ingen af dem var blevet spurgt.
[ear] Hikkede en lygtepæl lige ind i øret. / Den siger, det er fint. Den råber det.
[by:jogger] Mødte en motionist {n} m herfra. / Kun den ene var der frivilligt.
[by:jogger] Nogen sagde godmorgen. / Det var der ikke stemning for.
[by:jogger] Har været i kontakt med motion. / Det gik hurtigt over.
[by:sprinkler] Gled, hvor græsset blev vandet. / Græsset er af plastik.
[by:sprinkler] Sidst set {n} m hjemmefra, nyvandet. / Er ikke vokset.
[by:cat] Faldt over en kat {n} m hjemmefra. / Katten sov videre.
[by:cat] Sidst set ved siden af en kat. / Katten siger, at de aldrig har mødt hinanden.
[word] Gik ind i et ord {n} m herfra. / Det var endda stavet rigtigt.
[pic:bed] Har en udmærket seng derhjemme. / Det her er Prebens.
[pic:bed] Set i en hængekøje. / Der lå en i forvejen.
[pic:hats] Gik hjemmefra med én hat. / Er set med {hats}.
[pic:hats] De andre hatte er ikke vores. / Vi har kun én knage.
[pic:hats] Er begyndt at samle på hatte. / Sådan var det ikke i morges.
[pic:horse] Sidst set til hest. Baglæns. / Vi har ikke nogen hest.
[pic:door] Her er der {now} cm til døren. / Vi stod klar med lyset tændt.
[pic:door] Tættere på kom det ikke. / Vi havde lige sat kaffe over.
[pic:door] Her kan man se døren. / Resten er {n} m, vi helst ikke taler om.
[pic:door] Nøglen var {now} cm fra låsen. / Så kom hikket.
[pic:lids] Er på vej hjem med skraldespand. / {lids} indtil nu, uden at røre fortovet.
[pic:lids] Fortovet var ledigt. / Nogen valgte skraldespandene.
[pic:big #hic] Det her er et hik. / Det kunne høres {n} m væk.
[pic:big] Stod på fortovet for et sekund siden. / Gør det igen om et sekund.
[pic:big] Let at finde. / Lyt. Og kig så op.
[pic:ducks] Ænderne kiggede op. / De har set meget. Ikke det her.
[pic:ducks] Nogle ænder skulle over vejen. / Nogen skulle over ænderne.
[pic:friend] Preben gik med for en sikkerheds skyld. / Preben sover. Det går bedst for Preben.
[pic:friend] Ham med skægget er Preben. / Han sover. Han kan godt finde vej.
[pic:hand] Nogen tegnede en dør for at hjælpe. / Det var tæt på at være en god idé.
[pic:moon] Sidst set foran månen. / Den var kommet ned for at kigge.
[left pic:fall] Satte sig {left} m før døren. / Vi kunne se hinanden.
[doors3 #doors] Kommer forbi hvert halve minut. / Vi er holdt op med at vinke.
[near !pic:door #doors] Var {cm} cm fra døren. / Er nu {n} m fra døren.
[door !pic:door #doors] Gik {n} m forbi det rigtige hus. / Det var det med lys i.
[startle !by:lamp] Har givet en lygtepæl et chok undervejs. / Den venter på en undskyldning.
[bikes !by:bikes] Der væltede seks cykler undervejs. / Vi siger ikke noget.
[record] {n} m. Længere væk end nogensinde. / Vi ved ikke, om man må klappe.
[slip #hic] Prøvede at holde et hik inde. / Naboerne hørte, hvordan det gik.
[kind:trip pic:fall] Set {n} m herfra. Sovende. / Gå stille forbi.
[!pic:door] Huset ligger {n} m tilbage. / Vi har prøvet at råbe.
[!pic:door] Skulle af ved nummer 7. / Er {n} m inde i de andre numre.
[!pic:door] Hver gang vi kigger, er der længere hjem. / Lige nu er der {n} m.
`,found:`
[sent:milk !gave:milk =sent:milk] behold endelig. Kom med mælken.
[empty sent:milk =sent:milk] tag mælk med. Du er jo ude alligevel.
[empty sent:milk =sent:milk] kig under hatten efter mælk.
[empty sent:milk] spørg til mælken.
[empty] nævn ikke indkøbene.
[has:milk] mælken skal på køl.
[has:milk] mælken først. Så resten.
[has:bread] behold endelig. Kom med brødet.
[has:pate] leverpostejen skal på køl.
[has:pencil] pas på den røde blyant.
[has:bulb] forsigtig. Der er en pære med.
[has:postcard] adressen står på postkortet.
[gave:milk =gave:milk] ingen hast. Vi har mælken.
[gave =gave] ingen hast. Vi har fået varerne.
[!pic:door] vend om og giv et lille skub.
[] drejes en halv omgang. Ikke en hel.
[] peg på nummer 7.
[] opbevares stående.
[] sig hej fra os.
[] vi er ikke sure.
[] bliv der. Vi hopper derhen.
[] det er huset med lys i.
[] til venstre, og så stop. Så stop.
[] en holder døren. En skubber.
[] må ikke fodres. Der er aftensmad.
[] må ikke rystes.
[] leveres ved døren. Ikke over den.
[] spørg ikke. Det har vi gjort.
[] der er rester på komfuret.
[!boo #hic] sig bøh.
[!boo #hic] sig ikke bøh. Vi har prøvet.
[#hic] hold vejret. Begge to.
[!shoes #shoe] vi har den anden sko.
[=gag:doormat] vi vil gerne have måtten igen.
[=gag:spoon] tag skeen med.
[=gag:withThePost] kan sendes med posten.
[=gag:highDoor] ring på én gang. Og bliv stående.
[=gag:birdBox] fuglene vil gerne tale om det.
[=gag:overRoof] brug døren denne gang.
[=gag:lace] tag en saks med.
[=door] stop ved døren. Ikke efter.
[=near] der manglede kun {cm} cm.
[=pic:door] lidt længere. Og så stop.
[=by:bin] skraldespanden bliver, hvor den er.
[=by:bin] det er den uden hjul.
[=by:lamp] vær sød ved lygtepælen.
[=by:washing] bukserne er ikke vores.
[=by:bikes] ring med klokken.
[=by:hammock] lad nu Preben sove.
[=pic:bed] Preben må ikke vækkes.
[=by:undrawn] tag et reb med.
[=by:undrawn] træk til. Hatten går af.
[=by:cone] vores er den med ben.
[=by:barrier] grav forsigtigt.
[=by:crossout] hesten er ikke vores.
[=pic:horse] vi vil gerne hilse på hesten.
[=by:ducks] tæl ænderne først.
[=belly] denne side op.
[=waltz] næste dans er vores.
[=look] nævn ikke hullet.
[=duckling] ænderne har et par spørgsmål.
[=ear] sig undskyld. I det andet øre.
[=by:jogger] gå. Bare gå.
[=by:sprinkler] vent, til vandet stopper.
[=by:cat] giv ikke katten mad.
[=word] læs det højt.
[=pic:hats] én hat er nok.
[=pic:lids] lad være med at klappe.
[=pic:big] stil dig nedenunder.
[=pic:friend] tag begge to med. Stille.
[=startle] sig undskyld til lygtepælen.
[=water #hic] ikke mere vand, tak.
[left =left] der skal bare et lille skub til.
[night2 #time] det er i morgen nu. Sig det pænt.
[place:5] der er morgenmad.
`,whole:`
[tonight:moon] Der er ét vidne. Det er månen. / Den kom ned for at se bedre. / Nu har den også fået hikke. / månen skal op igen.
[tonight:moon] Månen lovede at holde øje. / Den holdt øje med det hele. / Den grinede så meget, at den fik hikke. / kig op og sig tak.
[tonight:other door] Der var to af sted i aften. / Den ene gik på hovedet. Den kom hjem. / Vores er gået {n} m for langt. / denne side op.
[tonight:other door] Nummer 8 ledte også efter en. / Deres gik på hovedet. Den er hjemme. / Vores er gået {n} m for langt. / denne side op.
[tonight:other !door] Der er to af sted i aften. / Den ene går på hovedet. / Vi er næsten sikre på, at det ikke er vores. / denne side op.
[tonight:snow] Der var spor i sneen. / En sko, en sok, i {n} m. / Og så et helt menneske. / bankes fri for sne. Tages ind.
[tonight:snow door] Vi fulgte sporene i sneen. / De går lige hen til vores dør. / Så går de hen over os. / tørres, før det tages ind.
[tonight:turned] Gik den anden vej i aften. / Der bor vi heller ikke. / Det er undersøgt i {n} m. / nej, den anden anden vej.
[tonight:turned] Vendte om. Endelig. / Det var bare det forkerte sted at vende. / {n} m for langt, den modsatte vej. / vend om igen. Kun én gang.
[tonight:swapped] Er hjemme, for en gangs skyld. / Det er huset, der er ude. / Set {n} m herfra på én sko. / huset. Der står 7 på.
[tonight:swapped] Satte kaffe over og stillede sig i døren. / Huset kom aldrig hjem. / Det er set {n} m herfra. Hoppende. / det er rødt og bekymrer sig.
[tonight:none] Havde ikke hikke. Gik lige hjem. / Det var bare ikke hjem. / Preben siger, det var hyggeligt. / det er inde ved siden af.
[tonight:none] Ingen hikke i aften. Vi var så glade. / Nøglen passede. Døren gik op. / Det var Prebens dør. / en dør længere henne, tak.
[tonight:dark] Strømmen er gået. / Vi hørte et hik. Så et bump. / Så "undskyld". / føl efter hatten.
[tonight:dark] Det her er skrevet i mørke. / Vi håber, det vender rigtigt. / Sidst hørt {n} m herfra. / sig noget. Så siger vi også noget.
[tonight:dark empty sent:milk] Alt er slukket. Ingen kan se noget. / Det plejer ikke at gøre en forskel. / Efter lyden at dømme {n} m herfra. / tag et lys med. Og mælk.
[tonight:bed] Tegneren er gået i seng. / Så langt nåede billedet. / Resten af vejen er {n} m. / tegn selv en streg hjem.
[tonight:bed] Her skulle have været et billede. / Så gik tegneren i seng. / Det ville vi også, hvis alle var hjemme. / godnat.
[tonight:glasses] Fandt et par briller og tog dem på. / Nu er der to af alting. / De er begge to gået {n} m for langt. / vi skal kun bruge den ene.
[tonight:glasses] Nogen har tabt et par briller. / Nogen har fundet dem. / Nu er nogen gået {n} m for langt. / brillerne er ikke vores.
[tonight:tidy] Nogen har ryddet op. / Alting er på plads. / Undtagen én ting. Den er {n} m væk. / sættes på plads.
[tonight:tidy] Der er ryddet op i hele gaden. / Nu ved vi, hvor alting er. / Næsten alting. / anden hylde til venstre.
[tonight:hush woken] Læs det her stille. / De var lige faldet i søvn. / {woken} af dem er oppe igen. / tys.
[tonight:hush !woken] Læs det her stille. / De er lige faldet i søvn. / Den ene på et fortov, {n} m herfra. / tys.
[tonight:hush woken] Det her er et opslag, der hvisker. / Det gjorde hikket ikke. / Der er lys i {woken} vinduer nu. / gå på tæer.
[tonight:birthday] Hatten holdt fødselsdag. / Kun for den nærmeste familie. / Nu er der {hats} hatte og ingen, der går hjem. / gem et stykke kage.
[tonight:birthday hats3] Var til fødselsdag hos en hat. / Gik derfra med {hats} hatte. / Ingen har spurgt efter dem. / du må godt beholde en.
[tonight:ducks] Ænderne flytter. / Nogen tilbød at bære. / Ænderne er fremme. For {n} m siden. / kig mellem ænderne.
[tonight:ducks] Ænderne flytter. Alle sammen. / Nogen holdt døren for dem. / De siger, det var {n} m for venligt. / ænderne siger tak.
[tonight:morning] Det er allerede morgen. / Vi holdt maden varm. Nu er det morgenmad. / Set {n} m fra bordet. / to æg. Spørg selv hvordan.
[tonight:morning !shoes] Godmorgen. / Gik ud i går aftes. Går stadig. / {n} m herfra i sokken fra i går. / godmorgen.
[tonight:laundry] Storvask. Alt er hængt ud. / Også en af os. {n} m ude. / Der kom kun én sok igen. / hænges til tørre.
[tonight:laundry] Vi har vasket alt, hvad vi kunne finde. / Vi kunne ikke finde alle. / Prøv snoren, {n} m herfra. / 40 grader. Må ikke centrifugeres.
[tonight:glasswater water] Alle har stillet et glas vand ud. / Det var pænt af dem. / Nu er hikket {n} m væk og højere. / tak. Ikke mere vand.
[tonight:glasswater water] Hele vejen har prøvet med vand. / Så prøvede den med mere vand. / Hikket er {n} m væk og har det fint. / prøv med et chok.
[tonight:digging] De graver vejen op. / De ved ikke hvorfor. / En af os gik ud for at spørge. {n} m. / kig ned først.
[tonight:digging by:undrawn] Vejen er fuld af huller i aften. / Vi har kigget i de fleste. / Et af dem hikkede. / tag en stige med.
[tonight:hurry] Kan ikke skrive ret meget. / Ud. Forbi. {n} m. / Vi skal løbe, vi har kun én sk / ri
[tonight:hurry] Huset har travlt i aften. / Det her opslag tog fire sekunder. / Turen tog {t} sekunder. / gerne hurtigt.
[tonight:bins] Skraldet blev sat ud for tidligt. / En af os kom ikke ind igen. / {n} m skraldespande. Vi har set i de fleste. / det er den med hatten.
[tonight:bins] Skraldet hentes i morgen. / Nogen gik ud for at være sikker. / Er nu {n} m mere end sikker. / må ikke afhentes.
[tonight:family] Preben har familien på besøg. / De har talt efter. Der er en for meget. / {n} m herfra, og sover trygt. / Preben siger, det går nok.
[tonight:family] Hele Prebens familie er her i aften. / De ligger og sover på vejen. / Den ene er ikke en Preben. / væk den med keglen.
[pic:horse] Red væk på en hest. Baglæns. / Hesten var streget over. / De så glade ud begge to. / behold hesten.
[pic:horse] Har fundet en anden vej hjem: en hest. / Den var streget over, så den var ledig. / Sidst set med ryggen til. / lad hesten bestemme.
[pic:friend] Preben gik med for en sikkerheds skyld. / Preben sov hele vejen. / Preben er hjemme. / prøv med lukkede øjne.
[pic:friend] Preben går i søvne. / Der gik en lysvågen med. / Kun den ene fandt døren. / spørg Preben om vej.
[pic:hand] Nogen tegnede en dør for at hjælpe. / Det var en rigtig god dør. / Den førte {n} m for langt. / brug den anden dør.
[pic:hand] Vi stod klar med en dør. / Så tegnede tegneren en lidt tættere på. / Det kan man ikke sige noget til. / ikke den dør.
[night2 !evening] Gik ud i går aftes. / Vi har hængt et nyt opslag op. / Det er kun tallet, der er nyt: {n} m. / det er i morgen nu. Sig det pænt.
[night2 !evening] Det er anden nat. / Vi har slukket og tændt lyset igen. / Det kan man ikke se på {n} m. / begynd at gå. Vi går jer i møde.
`,notes:`
[] pæn hat
[] set. Vi hilste
[] det er min mur
[] hænger den her endnu?
[] godt billede
[] ikke mig /spanden
[!shoes #shoe] hvad med skoen?
[] hvilken vej?
[] prøvet døren?
[] det hik kender vi
[] hilsen Preben
[by:lamp] undskyld /lygten
[by:ducks] rap
[by:bikes] hvis cykel er det?
[] held og lykke
[door] også forbi mig
[doors2] igen?
[] øv
`},fa:{title:`گم شده`,if:`اگه پیداش کردین: |پیداش کردین؟ `,strip:`پلاک ۷`,share:`گم شده: {name}. آخرین بار رو همین آگهی دیده شده.`,first:`
[sent:milk !gave #errand] رفته بود شیر بخره.
[sent:milk !gave #errand] فقط رفت یه شیر بخره.
[sent:milk !gave #errand] یه شیر خریدن مگه چقدر کار داره؟
[sent:milk !gave #errand] رفته شیر بخره. تا الان ماست شده.
[sent:pate !gave #errand] رفته بود کتلت بیاره.
[sent:pate !gave #errand] یه کتلت خواستم. هنوز منتظرم.
[sent:bread !gave #errand] رفته بود نون بگیره. صف هم نبود.
[sent:bread !gave #errand] رفت نون بگیره. لابد داره گندمش رو می‌کاره.
[sent:pencil !gave #errand] رفته بود یه مداد قرمز بخره.
[sent:bulb !gave #errand] رفته بود لامپ بخره. تو تاریکی.
[sent:postcard !gave #errand] رفت یه عکس بیاره. عکس خودش رو زدم.
[gave:milk #errand] شیر رسید. خودش نه.
[gave:bread #errand] نون رسید. خودش نه.
[gave:pate #errand] کتلت رسید. خودش نه.
[gave !gave:milk !gave:bread !gave:pate #errand] خریدها رسید. خودش نه.
[gave #errand] خریدها رو داد و راهش رو کشید رفت.
[#said] گفت دو دقیقه‌ای میام. لابد ساعتش خوابه.
[#said] گفت سر کوچه‌م. نگفت کدوم کوچه.
[#said] گفت تو راهم. راست هم می‌گفت.
[#said] گفت شما شام بخورین. ظرف‌ها رو هم شستیم.
[#said] گفت یه راه میون‌بر بلدم.
[#said] گفت منتظر نباش. منتظرم.
[#said] آخرین خبرش: خونه رو دارم می‌بینم.
[#said] گفت می‌رم یه هوایی بخورم. همه‌ش رو خورد.
[far #said] گفت یه دوری می‌زنم. زد.
[#key] کلید داره. مشکل کلید نیست.
[] خودش هنوز خبر نداره.
[] گم نشده. فقط اینجا نیست.
[] می‌گه خونه گم شده، نه من.
[] راه رو بلده. خونه رو نه.
[] صداش کنین میاد. از جلوتون هم رد می‌شه.
[] با همه گرم می‌گیره. با سطل هم.
[] شام ساعت هفت بود. ما هم پلاک هفتیم.
[] زنگ نزنین. گوشیش پیش خودمه.
[] همین الان اینجا بود.
[] یه دقیقه رفت سر کوچه.
[!shoes #shoe] یه لنگه کفش پاشه. اون یکی پیش منه.
[!shoes #shoe] نشونی: یه لنگه کفش، یه لنگه جوراب.
[shoes #shoe] این بار هر دو لنگه کفشش پاشه.
[door !doors2 #doors] یه سر اومد خونه. سرپایی.
[door #doors] تا دم در اومد. تعارف کردم، نموند.
[doors2 !doors3 #doors] امشب دو بار اومد دم در. نموند.
[doors3 #doors] امشب {doors} بار اومد دم در. نموند.
[near #doors] {cm} سانت مونده بود برسه.
[gag:spoon #key] کلید رو نبرده. قاشق برده.
[gag:doormat] پادری رو هم با خودش برده.
[gag:withThePost] با نامه‌ها اومد. با نامه‌ها رفت.
[gag:straightThrough #doors] از این در اومد تو، از اون در رفت.
[gag:goodEvening] مثل غریبه‌ها سلام کرد و رفت.
[gag:lace] بند کفشم رو بست به تیر چراغ و رفت.
[gag:birdBox] می‌خواست با کلید بره تو لونه‌ی پرنده.
[gag:highDoor] دو بار زنگ زد. تا گفتم کیه، رفته بود.
[gag:houseHasIt #hic] سکسکه‌ش رو داد به من و رفت.
[gag:turnsRound] یه لحظه روم رو برگردوندم.
[gag:overRoof #doors] از رو پشت‌بوم رفت. در هم داریم.
[gag:otherSide] پشت درخت بود. منم بودم.
[soon #time] همین {t} ثانیه پیش رفت.
[long #time] {t} ثانیه‌ست که رفته. دونه‌دونه شمردم.
[big #hic] اون صدا که شنیدین، سکسکه بود.
[hic20 #hic] تا الان {hic} تا سکسکه. دارم می‌شمرم.
[water #hic] آب هم خورد. فایده نداشت.
[boo #hic] چهار ثانیه خوب شده بود.
[saved !by:washing] براش لقمه گذاشتم. افتاد روش.
[night2 #time] دیشب رفت. برای دو دقیقه.
`,middle:`
[by:bin] {n} متر خونه رو رد کرده. / داره با یه سطل درددل می‌کنه.
[by:bin] به یه سطل تکیه داد. / سطل چرخ داشت.
[by:bin] {n} متر اون‌ورتر با یه سطل آشنا شده. / می‌گن خیلی با هم جورن.
[by:bin] تو کل کوچه یه سطل بود. / بعد از {n} متر پیداش کرد.
[by:bin] {n} متر رفت، رسید به یه سطل. / سطل از صبح همون‌جا بود.
[by:lamp] یه تیر چراغ نگهش داشت. / اون هم نگرانش شده بود.
[by:lamp] {n} متر اون‌ورتر، درست زیر چراغ. / پس تقصیر تاریکی نبوده.
[by:lamp] تیر چراغ خم شد کمکش کنه. / کمکی نکرد.
[by:lamp] تیر چراغ بهش تعظیم کرد. / هول شد.
[by:washing] {n} متر اون‌ورتر، لای ملافه‌ی مردم. / ملافه‌ها هنوز خیس بودن.
[by:washing] رفت لای رخت‌های مردم. / از اون‌ورش هنوز درنیومده.
[by:washing] {n} متر اون‌ورتر یه شلوار پیدا کرده. / اندازه‌ش هم هست.
[by:bikes] دستش خورد به یه دوچرخه. / شیش تا بودن.
[by:bikes] {n} متر اون‌ورتر، بین شیش تا دوچرخه، / پارک شده. قفل هم نداره.
[by:bikes] با شیش تا دوچرخه دیده شده. / خودش دوچرخه نداره.
[by:hammock] {n} متر اون‌ورتر، پیش هوشنگ‌خان. / هوشنگ‌خان خواب بود. خوابش پرید.
[by:hammock] هوشنگ‌خان رو از خواب بیدار کرده. / حالا دارن احوال‌پرسی می‌کنن.
[by:hammock] یکی هوشنگ‌خان رو بیدار کرده. / اسم نمی‌برم. اون بالا نوشته.
[by:undrawn] داره از نقاشی می‌افته بیرون. / کلاهش نمی‌خواد بره.
[by:undrawn] وسط پیاده‌رو یه چاله بود. / دیگه خالی نیست.
[by:undrawn] پیاده‌رو بعد از {n} متر تموم شد. / به یکی نگفته بودن.
[by:cone] {n} متر اون‌ورتر کلاهش فامیل دیده. / خداحافظی‌شون طول می‌کشه.
[by:cone] رفته مهمونی کله‌قندی‌ها. / کسی رو نمی‌شناسه. گفتن بشین، نشسته.
[by:cone cones #hic] به یه کله‌قندی سکسکه داد. / پسش داد.
[by:barrier] راه بسته بود. / امتحان هم کرد. بسته بود.
[by:barrier] {n} متر اون‌ورتر کارگران مشغول کارند. / این یکی نه.
[by:barrier] {n} متر رفت، رسید به بن‌بست. / هنوز داره دنبال در می‌گرده.
[by:crossout] {n} متر رفت، خورد به یه اشتباه. / این بار اشتباه ما نبود.
[by:crossout] {n} متر اون‌ورتر با یه اسب دیده شده. / رو اسبه خط کشیدن.
[by:ducks] رفته تو صف اردک‌ها. / نمی‌دونه صف چیه. وایساده.
[by:ducks] به اردک‌ها تعارف کرد اول برن. / هنوز دارن می‌رن.
[by:ducks] {n} متر اون‌ورتر نشست زمین. / اردک‌ها دورش زدن.
[pic:belly belly] از رو یه چیز بلند رد شد. با شکم. / می‌گه نقشه‌ش همین بوده.
[belly] سخت‌ترین جاش رو هم رد کرد. / دو تا دکمه جا گذاشت.
[pic:waltz waltz] آخرین بار داشت با یه دونده می‌رقصید. / دونده فقط می‌خواست رد شه.
[waltz] وسط پیاده‌رو یه دور رقصید. / آهنگی هم در کار نبود.
[look] صاف از رو یه چاله رد شد. / کسی به روش نیاورده.
[duckling] از رو یه خانواده اردک پرید. / جوجه‌ها هنوز دارن تعریف می‌کنن.
[ear] دم گوش تیر چراغ سکسکه کرد. / می‌گه چیزی نیست. داد می‌زنه می‌گه.
[by:jogger] یکی بهش گفت صبح بخیر. / بهش برخورد.
[by:jogger] خورد به یکی که داشت می‌دوید. / منتظرن افسر بیاد کروکی بکشه.
[by:jogger] {n} متر اون‌ورتر، وسط ورزش مردم. / خودش قصد ورزش نداشت.
[by:sprinkler] جلوی آب‌پاش لیز خورد. / چمنش مصنوعی بود.
[by:sprinkler] {n} متر اون‌ورتر آبش دادن. / قد نکشید.
[by:cat] {n} متر اون‌ورتر پاش گیر کرد به یه گربه. / گربه بیدار نشد.
[by:cat] آخرین بار کنار یه گربه دیدنش. / گربه می‌گه نمی‌شناسدش.
[word] رفت تو یه کلمه. / غلط املایی هم نداشت.
[pic:bed] تو خونه تخت داره. تخت خوبیه. / این یکی صاحب داره. هوشنگ‌خان.
[pic:bed] آخرین بار تو ننو دیده شده. / ننو یه‌نفره بود.
[pic:hats] با یه کلاه رفت بیرون. / با {hats} تا دیده شده.
[pic:hats] بقیه‌ی کلاه‌ها مال ما نیست. / ما یه جالباسی بیشتر نداریم.
[pic:hats] سر مردم کلاه نمی‌ذاره. / سر خودش می‌ذاره. {hats} تا.
[pic:horse] آخرین بار سوار اسب بود. برعکس. / ما اسب نداریم.
[pic:door] اینجا {now} سانت مونده به در. / چراغ هم روشن بود.
[pic:door] از این نزدیک‌تر نشد. / چایی هم دم کرده بودم.
[pic:door] این هم در. / بقیه‌ش {n} متره. حرفش رو نزنیم.
[pic:door] کلید {now} سانت با قفل فاصله داشت. / یهو سکسکه‌ش گرفت.
[pic:lids] داره سطل به سطل میاد خونه. / تا الان {lids} تا عوض کرده.
[pic:lids] پیاده‌رو خالی بود. / خودش سطل‌ها رو ترجیح داد.
[pic:big #hic] این یه سکسکه‌ست. / صداش {n} متر رفت. خودش هم دنبالش.
[pic:big] یه ثانیه پیش رو زمین بود. / یه ثانیه‌ی دیگه هم هست.
[pic:big] پیدا کردنش راحته. / گوش بدین. بعد بالا رو ببینین.
[pic:ducks] اردک‌ها بالا رو نگاه کردن. / خیلی چیزها دیدن. این رو نه.
[pic:ducks] راه رو برای اردک‌ها باز کرد. / خودش رفت هوا.
[pic:friend] هوشنگ‌خان هم باهاشه که تنها نباشه. / هوشنگ‌خان خوابه. بهتر هم راه می‌ره.
[pic:friend] هوشنگ‌خان اونه که ریش داره. / خوابه. ولی راه رو بلده.
[pic:hand] یکی براش یه در کشید که کمک کنه. / فکرش بد نبود. درش بد بود.
[pic:moon] آخرین بار جلوی ماه دیده شده. / ماه اومده بود پایین تماشا.
[left pic:fall] {left} متر مونده به در، نشست. / همدیگه رو می‌دیدیم.
[doors3 #doors] هر نیم دقیقه یه بار رد می‌شه. / دیگه براش دست تکون نمی‌دم.
[near !pic:door #doors] {cm} سانت مونده بود به در. / الان {n} متر اون‌ورتره.
[door !pic:door #doors] {n} متر خونه رو رد کرد. / همون که چراغش روشن بود.
[startle !by:lamp] سر راه یه تیر چراغ رو ترسونده. / تیر چراغ منتظر عذرخواهیه.
[bikes !by:bikes] سر راه شیش تا دوچرخه افتاده. / من چیزی نمی‌گم.
[record] {n} متر. از همیشه دورتر. / نمی‌دونم باید براش دست بزنم یا نه.
[slip #hic] خواست سکسکه‌ش رو نگه داره. / نتیجه رو همسایه‌ها شنیدن.
[kind:trip pic:fall] {n} متر اون‌ورتر خوابش برده. / یواش رد شین.
[!pic:door] خونه {n} متر عقب‌تره. / صداش هم زدم.
[!pic:door] قرار بود پلاک ۷ وایسه. / الان {n} متر رفته تو بقیه‌ی پلاک‌ها.
[!pic:door] هر بار نگاه می‌کنم دورتره. / الان {n} متر.
`,found:`
[sent:milk !gave:milk =sent:milk] خودش مال شما. شیر رو بیارین.
[empty sent:milk =sent:milk] بی‌زحمت یه شیر هم بگیرین.
[empty sent:milk =sent:milk] شاید شیر زیر کلاهشه.
[empty sent:milk] بپرسین شیر چی شد.
[empty] حرف خرید رو نزنین.
[has:milk] شیر رو بذارین تو یخچال.
[has:milk] اول شیر، بعد خودش.
[has:bread] خودش مال شما. نون مال من.
[has:pate] خودش مال شما. کتلت مال من.
[has:pencil] به مداد قرمز دست نزنین.
[has:bulb] یواش. لامپ دستشه.
[has:postcard] آدرس پشت عکسه.
[gave:milk =gave:milk] عجله نکنین. شیر رسید.
[gave =gave] عجله نکنین. خریدها رسید.
[] قابل نداره. مال خودتون.
[] دعواش نکنین. اون با من.
[] سروتهش کنین، خودش میاد.
[] یه چایی بدین، بفرستین بیاد.
[] بگین شام سرد شد.
[] بگین کاریش ندارم.
[] پلاک ۷. چراغش روشنه.
[] همون‌جا باشین. دارم میام.
[] یکی در رو بگیره، یکی خودش رو.
[] از در بیارین، نه از پشت‌بوم.
[] سلام برسونین.
[] تکونش ندین.
[!pic:door] یه کوچولو هلش بدین.
[!boo #hic] بگین پخ.
[!boo #hic] نگین پخ. امتحان کردیم.
[#hic] نفستون رو نگه دارین. دوتایی.
[!shoes #shoe] اون یکی کفشش پیش منه.
[=gag:doormat] پادری رو هم بیارین.
[=gag:spoon] قاشق رو هم بیارین.
[=gag:withThePost] با پست بفرستین. جا می‌شه.
[=gag:highDoor] یه بار زنگ بزنین. بعد وایسین.
[=gag:birdBox] پرنده‌ها کارش دارن.
[=gag:overRoof] این بار از در.
[=gag:lace] قیچی هم بیارین.
[=door] دم در نگهش دارین. همون‌جا.
[=near] همه‌ش {cm} سانت بود.
[=pic:door] یه ذره دیگه. بعد ایست.
[=by:bin] سطل همون‌جا بمونه.
[=by:bin] اونی که چرخ نداره مال ماست.
[=by:lamp] با تیر چراغ مهربون باشین.
[=by:washing] شلوار مال ما نیست.
[=by:bikes] یه زنگ بزنین.
[=by:hammock] هوشنگ‌خان رو بخوابونین.
[=pic:bed] هوشنگ‌خان رو بیدار نکنین.
[=by:undrawn] طناب بیارین.
[=by:undrawn] بکشینش بالا. کلاهش درمیاد.
[=by:cone] اونی که پا داره مال ماست.
[=by:barrier] بیل رو یواش بزنین.
[=by:crossout] اسبه مال ما نیست.
[=pic:horse] اسب رو هم بیارین، ببینیم.
[=by:ducks] اول اردک‌ها رو بشمرین.
[=belly] از این طرف بلندش کنین.
[=waltz] رقص بعدی مال ماست.
[=look] اسم چاله رو نیارین.
[=duckling] اردک‌ها یه عرضی دارن.
[=ear] تو گوشش داد نزنین.
[=by:jogger] ندوین. آروم بیارینش.
[=by:sprinkler] صبر کنین آب‌پاش وایسه.
[=by:cat] به گربه‌هه غذا ندین.
[=word] بلند بخونینش.
[=pic:hats] یه کلاه براش بسه.
[=pic:lids] براش دست نزنین.
[=pic:big] زیرش وایسین.
[=pic:friend] هر دو رو بیارین. بی‌صدا.
[=startle] از تیر چراغ عذرخواهی کنین.
[=water #hic] دیگه آب ندین، ممنون.
[left =left] یه کوچولو هل می‌خواد.
[night2 #time] فردا شده. یواش بهش بگین.
[place:5] صبحونه هست.
`,whole:`
[tonight:moon] یه شاهد داریم. ماهه. / اومد پایین که بهتر ببینه. / حالا اون هم سکسکه گرفته. / ماه رو بذارین سر جاش.
[tonight:moon] به ماه سپرده بودم حواسش باشه. / همه‌ش رو دیده. / از خنده سکسکه‌ش گرفته. / بالا رو ببینین، تشکر کنین.
[tonight:other door] امشب دو نفر رفتن بیرون. / یکیشون سروته بود. اون رسید. / مال ما {n} متر زیادی رفته. / این طرف بالا.
[tonight:other door] پلاک ۸ هم یکی گم کرده بود. / سروته بود، ولی رسید. / مال ما هنوز نه. {n} متر زیادی رفته. / این طرف بالا.
[tonight:other !door] امشب دو نفر بیرونن. / یکیشون سروته‌ست. / فکر کنم اون یکی مال ماست. / این طرف بالا.
[tonight:snow] رو برف جای پا بود. / یه کفش، یه جوراب، {n} متر. / بعد جای یه آدم کامل. / برفش رو بتکونین، بیارین تو.
[tonight:snow door] رد پاش رو تو برف گرفتیم. / تا دم در خودمون اومده. / بعد از رومون رد شده. / اول خشکش کنین.
[tonight:turned] امشب از راست به چپ رفت. / گفتم شاید این‌جوری برسه. / نرسید. {n} متر هم زیادی رفت. / برش گردونین. نه، اون‌وری.
[tonight:turned] امشب از اون طرف رفت. / خونه‌ی ما اون طرف هم نیست. / تا {n} متر گشتیم. / اون یکی اون طرف.
[tonight:swapped] خودش خونه‌ست. دم در وایساده. / خونه سر جاش نیست. / {n} متر اون‌ورتر، با یه لنگه کفش. / خونه رو بیارین. روش نوشته ۷.
[tonight:swapped] چایی دم کرد و منتظر موند. / خونه نیومد خونه. / {n} متر اون‌ورتر دیدنش. لی‌لی می‌کرد. / قرمزه. نگرانه.
[tonight:none] سکسکه نداشت. صاف رفت خونه. / خونه‌ی هوشنگ‌خان. / چایی هم خورد. / بغلیه.
[tonight:none] امشب سکسکه نداشت. ذوق کردم. / کلید رفت تو در. در باز شد. / هوشنگ‌خان بازش کرد. / یه در اون‌ورتر، بی‌زحمت.
[tonight:dark] برق رفته. / یه سکسکه اومد. بعد یه گرومپ. / بعد یکی گفت ببخشید. / کلاهش رو بکشین. زیرشه.
[tonight:dark] این رو تو تاریکی نوشتم. / امیدوارم سروته نباشه. / آخرین صداش از {n} متر اون‌ورتر اومد. / یه چیزی بگین. منم می‌گم.
[tonight:dark empty sent:milk] برق رفته. کسی چیزی نمی‌بینه. / برای بعضی‌ها فرقی نکرده. / از رو صداش، {n} متر اون‌ورتره. / شمع بیارین. شیر هم.
[tonight:bed] نقاش رفته بخوابه. / عکس تا همین‌جا رسید. / بقیه‌ی راه {n} متره. / یه خط بکشین تا خونه.
[tonight:bed] اینجا قرار بود عکس باشه. / نقاش خوابش گرفت. / منم می‌خوابیدم، اگه همه خونه بودن. / شب بخیر.
[tonight:glasses] یه عینک پیدا کرد، زد به چشمش. / حالا همه‌چی دو تاست. / هر دوشون {n} متر زیادی رفتن. / یکیش بسه، ممنون.
[tonight:glasses] یکی عینکش رو گم کرده. / یکی عینک رو پیدا کرده. / حالا یکی {n} متر زیادی رفته. / عینک مال ما نیست.
[tonight:tidy] یکی کوچه رو مرتب کرده. / همه‌چی سر جاشه. / جز یه چیز. {n} متر اون‌ورتره. / بذارین سر جاش.
[tonight:tidy] یکی اینجا رو مرتب کرده. / دیگه هیچی پیدا نمی‌شه. / یه نفر هم پیدا نمی‌شه. / طبقه‌ی دوم، سمت چپ.
[tonight:hush woken] این رو یواش بخونین. / تازه خوابشون برده بود. / {woken} نفرشون باز بیدار شدن. / هیس.
[tonight:hush !woken] این رو یواش بخونین. / تازه خوابشون برده. / یکیشون رو پیاده‌رو، {n} متر اون‌ورتر. / هیس.
[tonight:hush woken] این آگهی رو یواش نوشتم. / سکسکه‌ها یواش نبودن. / چراغ {woken} تا پنجره روشن شد. / نوک‌پا بیارینش.
[tonight:birthday] تولد کلاهش بود. / گفتن خودمونیه. / شدن {hats} تا کلاه. کسی هم نمی‌ره. / یه تیکه کیک نگه دارین.
[tonight:birthday hats3] رفت تولد یه کلاه. / با {hats} تا کلاه اومد بیرون. / کسی هم دنبالشون نیومده. / یکیش مال شما.
[tonight:ducks] اردک‌ها اسباب‌کشی دارن. / یکی گفت کمک نمی‌خواین؟ / اونا رسیدن. {n} متر پیش. / بین اردک‌ها رو بگردین.
[tonight:ducks] اردک‌ها دارن از این کوچه می‌رن. / یکی {n} متر بدرقه‌شون کرد. / از بس تعارف داره. / اردک‌ها تشکر کردن.
[tonight:morning] صبح شد. / شام رو گرم نگه داشتم. شد صبحونه. / خودش {n} متر اون‌ورتره. / بپرسین تخم‌مرغ چه‌جوری.
[tonight:morning !shoes] صبح بخیر. / دیشب رفت بیرون. هنوز داره می‌ره. / {n} متر اون‌ورتر، با جوراب دیروز. / صبح بخیر.
[tonight:laundry] خونه‌تکونیه. همه‌چی بیرونه. / خودش هم بیرونه. {n} متر بیرون. / از جوراب‌ها یه لنگه برگشته. / پهنش کنین خشک شه.
[tonight:laundry] هرچی پیدا کردیم شستیم. / همه رو پیدا نکردیم. / بند رخت رو ببینین، {n} متر اون‌ورتر. / با آب ولرم. نچلونینش.
[tonight:glasswater water] همه براش آب گذاشتن لب پنجره. / دستشون درد نکنه. / حالا {n} متر اون‌ورتره. صداش هم بلندتر. / دیگه آب ندین.
[tonight:glasswater water] کل کوچه گفت آب بخوره خوب می‌شه. / خورد. / خوب نشد. {n} متر هم رفت. / بترسونینش.
[tonight:digging] باز کوچه رو کندن. / خودشون هم نمی‌دونن چرا. / یکی {n} متر رفته بپرسه. / اول جلوی پاتون رو ببینین.
[tonight:digging by:undrawn] امشب کوچه پر از چاله‌ست. / بیشترشون رو نگاه کردیم. / یکیشون سکسکه کرد. / نردبون بیارین.
[tonight:hurry] وقت ندارم زیاد بنویسم. / رفت. رد شد. {n} متر. / باید بدوم، یه لنگه کفش بیشتر ند / زنگ بز
[tonight:hurry] امشب خونه عجله داره. / این آگهی چهار ثانیه طول کشید. / پیاده‌رویش {t} ثانیه. / بدوین.
[tonight:bins] سطل‌ها رو زود گذاشتن بیرون. / یکی از ما دیگه نیومد تو. / {n} متر سطل. بیشترش رو گشتم. / اونی که کلاه داره.
[tonight:bins] فردا میان سطل‌ها رو ببرن. / رفت که مطمئن شه. / {n} متر از مطمئن هم رد شده. / این یکی رو نبرن.
[tonight:family] هوشنگ‌خان مهمون داره. / شمردن. یکی زیاده. / {n} متر خونه رو رد کرده، خوابش هم برده. / هوشنگ‌خان می‌گه بمونه.
[tonight:family] فامیل هوشنگ‌خان همه اینجان. / همه تو کوچه خوابن. / یکیشون فامیل نیست. / اون که کلاهش قندیه.
[pic:horse] سوار یه اسب شد و رفت. برعکس. / رو اسبه خط کشیده بودن. / هر دو خوشحال بودن. / اسب رو نگه دارین.
[pic:horse] یه اسب گیر آورد. / خط خورده بود، پس صاحب نداشت. / روش به ما بود و دور می‌شد. / بذارین اسبه تصمیم بگیره.
[pic:friend] هوشنگ‌خان باهاش رفت که گم نشه. / هوشنگ‌خان تموم راه خواب بود. / هوشنگ‌خان رسید. / بگین چشم‌بسته بیاد.
[pic:friend] هوشنگ‌خان تو خواب راه می‌ره. / یکی هم بیدار باهاش رفت. / فقط یکیشون در رو پیدا کرد. / از هوشنگ‌خان بپرسین.
[pic:hand] یکی براش یه در کشید. / در خیلی خوبی بود. / از {n} متر اون‌ورتر سر در آورد. / اون یکی در.
[pic:hand] من در رو باز گذاشته بودم. / نقاش یکی نزدیک‌تر کشید. / آدم چی بگه. / اون در نه.
[night2 !evening] از دیشب رفته. / یه آگهی نو زدم. / فقط عددش عوض شده: {n} متر. / فردا شده. یواش بهش بگین.
[night2 !evening] شب دومه. / چراغ رو خاموش و روشن کردم. / از {n} متر معلوم نیست. / راه بیفتین. منم میام.
`,notes:`
[] چه کلاه قشنگی
[] دیدمش. سلام کردم
[] این دیوار منه
[] هنوز پیدا نشده؟
[] عکسش خوب افتاده
[] من نبودم. امضا: سطل
[!shoes #shoe] کفشش چی شد؟
[] از کدوم طرف؟
[] در رو امتحان کرده؟
[] این سکسکه آشناست
[] سلام. امضا: هوشنگ
[by:lamp] شرمنده. امضا: چراغ
[by:ducks] کواک
[by:bikes] این دوچرخه مال کیه؟
[] خدا قوت
[door] از جلوی ما هم رد شد
[doors2] باز هم؟
`}};function T(e,t){let{did:n}=e,r=e.sent??`milk`,i=[`by:${e.by}`,`kind:${e.kind}`,`place:${e.place}`,`pic:${t}`,`sent:${r}`,e.tonight&&`tonight:${e.tonight}`,!!e.tonight&&`evening`,e.word&&`word`,e.has?`has`:!e.gave&&`empty`,e.has&&`has:${e.has}`,e.gave&&`gave`,e.gave&&`gave:${e.gave}`,e.doors>0&&`door`,e.doors>1&&`doors2`,e.doors>2&&`doors3`,(e.cm??999)<=40&&`near`,...e.gags.map(e=>`gag:${e}`),e.t<20&&`soon`,e.t>60&&`long`,e.far>=250&&`far`,e.left<=15&&`left`,e.night>1&&`night2`,e.hats>2&&`hats3`,(n.hic??0)>=20&&`hic20`,e.woken>1&&`woken`,e.shoes&&`shoes`,e.record&&`record`,...[`big`,`startle`,`bikes`,`cones`,`saved`,`water`,`boo`,`slip`,`belly`,`waltz`,`look`,`duckling`,`ear`].filter(e=>n[e])];return new Set(i.filter(e=>!!e))}var E=(e,t=25)=>({n:e.far,t:Math.round(e.t),cm:e.cm??100,left:e.left,doors:e.doors,hats:e.hats+1,lids:e.chain,hic:e.did.hic??0,woken:e.woken,now:t}),D=new Map;function O(e){let t=D.get(e);return t||(t=e.trim().split(`
`).map(e=>{let[,t=``,n=``]=/^\s*\[(.*?)\] (.+?)\s*$/.exec(e)??[],r=t.split(` `).filter(e=>e);return{text:n,needs:r.filter(e=>e[0]!==`#`),tags:[...r.filter(e=>e[0]===`#`),...n.match(/\{\w+\}/g)??[],`#${n.split(` `,2).join(` `)}`]}}),D.set(e,t),t)}var k=(e,t,n)=>e.needs.every(e=>e[0]===`!`?!t.has(e.slice(1)):e[0]===`=`?n.has(e.slice(1)):t.has(e)),A=e=>e.needs.reduce((e,t)=>e*(t[0]===`=`?14:t[0]===`!`||t===`pic:fall`||t.startsWith(`kind:`)?1:t.startsWith(`pic:`)?12:t.startsWith(`by:`)?6:ee.has(t)?1.3:3.2),1),ee=new Set([`empty`,`door`,`doors2`,`evening`,`bikes`,`cones`,`startle`,`long`,`hic20`,`near`,`big`,`record`]);function j(e,t,n,r,i,a){return te(e,O(t).filter(e=>k(e,n,r)&&!e.tags.some(e=>i.has(e))),i,r,a)}function te(e,t,n,r,i){let a=t.filter(e=>!i.has(e.text.split(` / `)[0])),o=a.length?a:t,s=e()*o.reduce((e,t)=>e+A(t),0),c=o.find(e=>(s-=A(e))<0)??o[o.length-1];for(let e of c.tags)n.add(e);for(let e of c.needs)e[0]!==`!`&&r.add(e.replace(`=`,``));return c}function ne(t,n,r,i=new Set,a=0){let o=e(n.seed*31+n.far+a*7919),s=w[t],c=T(n,r),l=new Set,u=new Set,d=O(s.whole).filter(e=>k(e,c,l)),f=d.filter(e=>e.needs.some(e=>re.has(e))),p=f.length?f:d,m=p.some(e=>!i.has(e.text.split(` / `)[0]));if(p.length&&(f.length?a%3!=2:o()<.6&&a%2==0&&m))return te(o,p,u,l,i).text.split(` / `);let h=new Set([...c].filter(e=>r===`fall`||!/^(by:|word|kind:)/.test(e))),g=j(o,s.middle,h,l,u,i),_=j(o,s.first,h,l,u,i),v=j(o,s.found,h,l,u,i),y=o()<.5?[j(o,s.notes,h,l,u,i).text]:[];return[_.text,...g.text.split(` / `),v.text,...y]}var re=new Set([`tonight:other`,`tonight:snow`,`tonight:turned`,`tonight:moon`,`tonight:swapped`,`tonight:none`,`pic:horse`,`pic:friend`,`pic:hand`]),M={w:360,h:450},N=24,ie=312,P=180,ae={sheet:`#fdf7e6`,ink:f,red:r,line:f,shadow:`rgba(23,19,31,.34)`},oe={dark:{sheet:`#1d1730`,ink:`#fff3d6`,red:`#ff9a9a`,line:`#8f86ad`,shadow:`rgba(0,0,0,.5)`},bed:{sheet:i,line:`#8a90a0`,ink:`#4a4d58`},tidy:{sheet:`#ffffff`},moon:{sheet:`#fff6cf`},hush:{sheet:`#f1ecfa`},laundry:{sheet:`#ffffff`}},F=e=>({...ae,...e.place===4&&!e.tonight?{sheet:`#fff6d2`,line:u,ink:`#101a50`}:{},...e.tonight&&oe[e.tonight]}),I={title:[79,65],pic:[89,140],name:[263,35],lines:290,found:351,cut:364,strips:1},L=e=>e===`turned`?{title:[424,66],pic:[230,131],name:[212,36],lines:136,found:111,cut:88,strips:-1}:e===`moon`?{...I,title:[72,60],pic:[82,148],name:[263,34],lines:287,found:348}:e===`hush`?{...I,title:[66,42],pic:[84,139]}:I,se=e=>({x:44,y:L(e).name[0],w:272,h:49}),R=e=>e===`other`,ce=(e,t)=>t===`tidy`?0:t===`hurry`?.05:(_(e,1)<.5?-1:1)*(.012+.012*_(e,2));function z(e,t,n,r){let i=o(e,t,r).width;return i>n?t*n/i:t}var B={size:18.4,wide:296},V=e=>d(e)?17:B.size,le=e=>z(e,V(e),B.wide,{weight:.13}),ue=e=>d(e)?13.4:14.6;function H(e,t,n,r,i,a=280,o=P){let c=z(t,r,a,i);return s(e,t,o,n,c,{align:`center`,drunk:.7,...i}),c}var de=e=>[...e].every(e=>e===` `||e===`‌`||a(e)||!!c(e,!0)),et=`'Chalkboard SE', 'Comic Sans MS', 'Comic Neue', 'Coming Soon', casual, 'Marker Felt', cursive, sans-serif`;function U(e,t,n){let r=F(t),i=L(t.tonight).name[0];if(!t.note||n>122)return;let a={weight:.11,color:r.ink===`#17131f`?u:r.ink,seed:9,align:`center`,maxWidth:74,lineHeight:.98},{lines:c}=o(t.note,13.5,a);e.save(),e.translate(287,i-13),e.rotate(-.13),s(e,t.note,0,4-(c.length-1)*7,13.5,a),e.restore()}function tt(e,t,n){let r=d(t),i=L(n.tonight).name,a=i[0]-(r?5:0),c=i[1]*(r?.9:/\p{Lu}\p{M}/u.test(t.normalize(`NFD`))?.82:1),l=F(n).ink;if(de(t)){let r={weight:.155,color:l,seed:n.seed%97+1,drunk:n.tonight===`tidy`?0:.8},i=z(t,c,272,r);return t.trim()&&s(e,t,P,a,i,{...r,align:`center`}),U(e,n,o(t,i,r).width),{size:i,upTo:e=>o(t.slice(0,e),i,r).width}}e.save(),e.fillStyle=l,e.textAlign=`center`,e.textBaseline=`alphabetic`;let u=t=>{e.font=`700 ${t}px ${et}`};u(c*.92);let f=c*.92*Math.min(1,272/e.measureText(t).width);u(f),e.fillText(t,P,a);let p=e.measureText(t).width;return e.restore(),U(e,n,p),{size:f,upTo:n=>{e.save(),u(f);let r=e.measureText(t.slice(0,n)).width;return e.restore(),r}}}var nt={1:[`#c9301f`,`#dd5442`,`#8f1d12`],2:[`#17766f`,`#3a8f86`,`#0c4a47`],3:[`#65308f`,`#8450ab`,`#3b1760`],4:[i,i,`#8fa9e6`],5:[`#f3a47c`,`#f8bd97`,`#c97750`]},W={dark:[`#0b0817`,`#14102a`,`#2a2244`],moon:[`#1d2a78`,`#2d3b92`,`#111a52`],snow:[`#6f9fc4`,`#86b2d3`,`#4c7da3`],other:[`#1f7fd0`,`#4497de`,`#125592`],laundry:[`#8fd3f0`,`#b4e4f8`,`#5aa9cc`],bins:[`#12857f`,`#2b9a92`,`#0a5450`],bed:[i,i,`#c3c8d2`],tidy:[`#c9beb0`,`#c9beb0`,`#a99a8c`],birthday:[`#ff5fa2`,`#ff85b9`,`#c93577`],hush:[`#2a1c4f`,`#382a63`,`#170d33`],morning:[`#f3a47c`,`#f8bd97`,`#c97750`],swapped:[`#ff8ab3`,`#ffa5c6`,`#e8427c`]},rt=e=>(e.tonight&&W[e.tonight])??nt[e.place],it=e=>rt(e)[0];function at(e,t,r){let{w:i,h:a}=M,o=y([-20,-20,i+20,-20,i+20,a+20,-20,a+20]),s=r.tonight,c=s?!(s in W)||s===`dark`||s===`moon`||s===`snow`:r.place!==4,[l,d,p]=rt(r);e.fillStyle=l,e.fillRect(0,0,i,a);let m=()=>{e.fillStyle=n,e.globalAlpha=.75;for(let t=0;t<36;t++)e.fillRect(t*13+4,0,.8,a),e.fillRect(0,t*13+5,i,.8);e.globalAlpha=1};if(l===`#fdfdf8`){if(m(),s!==`bed`){t.begin(3);for(let[e,n]of[[2,40],[346,210],[4,330]])t.line(g([[e,n],[e+9,n+18],[e-4,n+34],[e+8,n+52]],!1),1.6,u);t.line({closed:!1,p:[15,-5,15.6,220,15,460]},1.2,`#e2566b`)}}else if(t.begin(5),s!==`tidy`&&t.scrib(o,d,8.5,24,1.98,12),c)for(let e=0;e<21;e++)for(let n=-1;n<8;n++){let i=n*52+(e%2?26:0),a=e*22,o=_(n+9,e,r.seed%7);o>.34||(t.begin(n*31+e),t.line(y([i+3,a+3+2*o,i+47,a+2,i+48,a+19,i+2+3*o,a+20]),1.3,p))}else if(s===`bins`){for(let e of[146,214])t.begin(e),t.shape(v(e,15,17,15),`#fff`,2.4),t.fill(v(e+3,11,5.4),f);for(let e of[70,290])t.begin(e),t.line({closed:!1,p:[e,30,e+2,240,e,460]},3,p)}else if(s!==`laundry`&&s!==`morning`)for(let e=0;e<26;e++){t.begin(e);let n=_(e,1,r.seed)*i,o=_(e,2,r.seed)*a;t.line({closed:!1,p:[n,o,n+9,o-1,n+20+14*_(e,3),o+1]},1.3,p)}}function ot(e,t,n,r,i,a){let o=ie/9,c=n.tonight===`tidy`?-1:1+Math.floor(_(n.seed,5)*7),l=60*r.strips;for(let u=0;u<9;u++){if(u===c)continue;let d=N+u*o,f=n.tonight===`tidy`,p=f?0:_(n.seed,u,7)-.5,m=r.cut,h=l+p*6,g=y([d+.4,m,d+o-.4,m,d+o-.6+p*3,m+h,d+.8+p*3,m+h+p*2.4]);if(t.begin(u+40),a){t.fill(S(g,4,5),i.shadow);continue}t.fill(g,i.sheet),t.line(y([d+.4,m,d+.8+p*3,m+h,d+o-.6+p*3,m+h,d+o-.4,m],!1),1.9,i.line),e.save(),e.translate(d+o/2+p*2,m+h/2),e.rotate(-Math.PI/2*r.strips);let v={weight:.13,color:i.ink,seed:u+1,drunk:f?0:.8,align:`center`};s(e,n.strip,0,5.4,z(n.strip,n.strip.length<3?22:16,50,v),v),e.restore()}}function st(e,t,n){let r=L(n.tonight),i=F(n),a=n.tonight===`tidy`,o=r.strips>0?18:r.cut,s=r.strips>0?r.cut:434,c=y([N,o,336,o+(a?0:1.5),336+ +!a,s,N,s]);t.begin(11),t.fill(S(c,4,5),i.shadow),ot(e,t,n,r,i,!0),t.fill(c,i.sheet),ot(e,t,n,r,i,!1),t.begin(12),t.line(r.strips>0?y([N,s,N,o,336,o+(a?0:1.5),336+ +!a,s],!1):y([N,o,N,s,336,s,336,o],!1),2.3,i.line),e.strokeStyle=i.line,e.lineWidth=1.5,e.setLineDash([6,5]),e.beginPath(),e.moveTo(26,r.cut),e.lineTo(334,r.cut),e.stroke(),e.setLineDash([])}function ct(e,t){let n=new x(e),r=L(t.tonight),i=F(t),a=t.tonight,o=a===`tidy`;n.amp=o?0:.5,at(e,n,t),e.save(),G(e,t),t.night>1&&!a&&(e.save(),e.translate(P,230),e.rotate(-.1),e.translate(-180,-230),n.begin(2),n.fill(y([N,12,336,14,336,428,N,428]),`#e9d8a6`),n.line(y([N,12,336,14,336,428,N,428]),2,`#8f7a45`),e.restore()),st(e,n,t);let s={color:i.ink,weight:.125,drunk:o?0:.7,seed:t.seed%89},c=d(t.title),l=t.title.length>4&&!c;if(H(e,t.title,r.title[0]-(c?13*r.title[1]/65:0),r.title[1]*(c?.65:l?.94:1),{color:a===`hush`?i.ink:i.red,weight:a===`hush`?.12:l?.165:.19,seed:t.seed%13+1,drunk:o?0:l?.7:1,spread:l?3:0},272),a===`snow`)for(let e=0;e<40;e++)n.begin(e),n.fill(v(_(e,1)*M.w,40+_(e,2)*(M.h-50),1.6+2*_(e,3)),e%2?`#fff`:`#dfeaf2`);lt(e,n,t,r,i);let u=t.lines.some(d),f=t.lines.filter(Boolean).length>2,p=a===`hush`?15.5:u?f?15.6:16.6:17.8,m=u?f?20:22.4:19.2,h=u?r.strips>0?2.5:-2:0;t.lines.forEach((t,n)=>H(e,t,r.lines+h+n*m,p,{...s,drunk:u?Math.min(s.drunk,.4):s.drunk,seed:s.seed+n*7})),H(e,t.found,r.found+(h>0?1.5:0),V(t.found),{...s,color:i.red,weight:.13,drunk:u?Math.min(s.drunk,.4):s.drunk},B.wide),tn(e,n,t,r,i),e.restore(),nn(e,n,t)}function G(e,t){e.translate(M.w/2,M.h/2),e.rotate(ce(t.seed,t.tonight)+(R(t.tonight)?Math.PI:0)),e.translate(-M.w/2,-M.h/2)}function lt(e,t,n,r,a,o){let[s,c]=r.pic,l=n.tonight===`tidy`?0:(_(n.seed,3)-.5)*.02;if(e.save(),e.translate(P,s+c/2),e.rotate(l),e.translate(-138,-c/2),o?e.drawImage(o,0,0,276,c):(t.fill(y([0,0,276,0,276,c,0,c]),n.tonight===`dark`?`#0b0817`:i),n.undrawn&&en(e,t,n,276,c)),n.tonight===`dark`&&o)for(let[t,n]of[[64,.6],[82,.55]])e.globalAlpha=n,e.fillStyle=`#0b0817`,e.beginPath(),e.rect(0,0,276,c),e.moveTo(91.08+t,c*.62),e.arc(91.08,c*.62,t,0,7,!0),e.fill(`evenodd`),e.globalAlpha=1;t.begin(21),t.line(y([0,0,276,.6,275.6,c,.5,c-.4]),2.5,a.line),e.restore()}function ut(e,t,n){let r=new x(e);r.amp=t.tonight===`tidy`?0:.5,e.save(),G(e,t),lt(e,r,t,L(t.tonight),F(t),n),e.restore()}var dt=e=>[276,L(e).pic[1]];function en(e,t,n,i,a){let o=`#5a5e6a`;t.begin(4),t.line({closed:!1,p:[6,a-17,i*.5,a-18,i-6,a-16]},2.4,o),((t,n,r,i)=>{e.strokeStyle=o,e.lineWidth=1.7,e.setLineDash([7,5]),e.strokeRect(t,n,r,i),e.setLineDash([])})(i*.6,a-17-74,82,74),H(e,n.undrawn,a-17-25,36,{weight:.15,color:o,seed:3},72,i*.6+41);let s=i*.32;t.line(v(s,a-44,19,26),2.4,o),t.line({closed:!1,p:[s-13,a-65,s-1,a-98,s+12,a-66]},2.4,o);for(let e of[-7,6])t.line({closed:!1,p:[s+e-3,a-55,s+e+3,a-49]},2,o);t.line({closed:!1,p:[s+19,a-44,s+34,a-50]},2.2,o),t.line({closed:!1,p:[s-6,a-32,s+5,a-33]},2,o),t.begin(9),t.line(S(v(0,0,58,50),i*.6+41,a-54),3.6,r),t.line(g([[s+34,a-50],[i*.52,a-108],[i*.8,a-118],[i-14,a-60],[i-6,a+6]],!1),1.6,`#8a90a0`)}function tn(e,t,n,i,a){let o=n.tonight;if(t.halo=0,o===`glasswater`)for(let[n,r,i]of[[296,60,27],[303,71,26]])e.globalAlpha=.3,t.begin(i),t.line(v(n,r,i),5,`#3aa0d8`),e.globalAlpha=1;if(o===`ducks`)for(let e=0;e<7;e++){let n=30+e%2*5,r=234-e*25;t.begin(e);for(let e of[-.5,0,.5])t.line({closed:!1,p:[n,r,n+3*Math.sin(e*1.6),r-4,n+7*Math.sin(e*1.6),r-7]},1.5,`#e07b00`)}if(o===`birthday`){let e=[`#ffd400`,`#ff5fa2`,`#12a5a0`,`#7a4be0`,`#ff7a00`,`#2742e8`];t.line(g([[4,2],[100,9],[P,3],[260,9],[356,1]],!1),1.8,f);for(let n=0;n<11;n++){let r=32+n*29.5,i=6+2.5*Math.sin(n*1.25-.4);t.begin(n),t.shape(y([r-8,i,r+9,i+1,r+1,i+16]),e[n%6],1.5)}}else if(o===`laundry`){t.line({closed:!1,p:[-30,13,180,21,400,10]},2.6,f);for(let e of[50,310])t.begin(e),t.shape(y([e-4.5,3,e+4.5,3,e+4,33,e-4,33]),`#d9954e`,1.8),t.line({closed:!1,p:[e-4,19,e+4,18.5]},1.8,f)}else if(o===`digging`)for(let[n,i,a]of[[40,26,-.6],[322,24,.55]]){e.save(),e.translate(n,i),e.rotate(a),t.begin(n),t.fill(y([-34,-9,34,-8,33,9,-34,8]),`#fff`);for(let e=0;e<4;e++)t.fill(y([-32+e*18,-9,-22+e*18,-9,-28+e*18,9,-38+e*18,9]),r);t.line(y([-34,-9,34,-8,33,9,-34,8]),1.5,f),e.restore()}else if(o===`tidy`)for(let t of[40,320])e.fillStyle=`#8b8f98`,e.fillRect(t-6,27,12,2.2);else o===`hurry`?p(t,318,26,.5):i.strips<0?(p(t,40,428,.55),p(t,322,428,-.5)):(p(t,38,26,-.52),p(t,324,25,.5))}function nn(e,t,n){let r=n.tonight,{h:i}=M;if(r===`snow`){t.begin(4);let e=[[-10,-10,1]];e.push([-10,27],[30,19],[62,26],[96,15],[150,20],[200,14],[262,22],[300,16],[334,25],[372,20],[372,-10,1]),t.shape(g(e,!0),`#fff`,2.4),t.begin(8),t.shape(g([[-10,i+10,1],[-10,i-14],[60,i-22],[130,i-9],[230,i-13],[310,i-24],[372,i-12],[372,i+10,1]],!0),`#fff`,2.4)}if(r===`dark`){e.globalAlpha=.16;for(let t of[150,96,52])e.fillStyle=`#ffcf5a`,e.beginPath(),e.arc(322,66,t,0,7),e.fill();e.globalAlpha=1,t.begin(3),t.shape(y([314,62,330,62,331,104,313,104]),`#fff3d6`,2,`#0b0817`),t.shape(g([[322,60,1],[314,48],[323,28,1],[331,48]],!0),`#ffb400`,2,`#0b0817`)}}function rn({view:e,box:t},n,r,i,a){let o=document.createElement(`canvas`);o.width=Math.round(n),o.height=Math.round(r);let[s,,c,l]=an(t,r/n),u=c-s,d=e.tonight===`moon`&&!e.hik.fall,f=Math.max(d?4.4:5.6,u),p=390/f,g=d?(46+p*(e.hik.y+1.62)/.53)/m:Math.max(700,(l+.5)*p/m),_=s-(f-u)/2,v=Math.round(g*m),y=n/(u*p),x=o.getContext(`2d`,{alpha:!1}),S=h(),C={w:390,h:g,safeTop:0,safeBottom:0,calm:!1,lang:i,tr:a,photo:!0},w=e.placeTo===void 0?0:b((_+f-e.placeTo)/f,0,1.1),T={...e,slopeAt:()=>0,camX:_,streetW:f,placeBlend:w};S.resize(390,g,y);for(let e=0;e<2;e++)x.setTransform(y,0,0,y,-(s-_)*p*y,-(v-l*p)*y),S.render(x,T,C);return S.resize(1,1,1),o}function an([e,t,n,r],i){if((r-t)/(n-e)>i){let a=(r-t)/i-(n-e);return[e-a/2,t,n+a/2,r]}return[e,t,n,t+(n-e)*i]}var K=3,on=`https://majidkabir.github.io/hik/`,sn={bin:`wordBin`,lamp:`wordLamp`,hammock:`wordHammock`,washing:`wordWashing`};function cn(e,n,r){let i=C(e.shots,e.told.seed,e.turn),a=i.view.house?.keyCm,o=e.said?.lang===n?e.said:e.said={lang:n,text:ne(n,e.told,i.id,new Set(r.flatMap(e=>e.said?.lang===n?e.said.text:[])),e.turn)},s=E(e.told,a===void 0?void 0:Math.round(a));return{shot:i,text:o.text.map(e=>function(e,n,r){return n.replace(/\{(\w+)\}/g,(n,i)=>{let a=r[i];return a===void 0?n:e===`fa`?t(String(a)):String(a)})}(n,e,s))}}function q(e,t){let n=w[e].if.split(`|`).map(e=>e+t);return n.find(e=>le(e)>=ue(e))??n[n.length-1]}function J(e,t,n,r){let{shot:i,text:a}=cn(e,t,r),{seed:o,place:s,night:c,tonight:l,by:u}=e.told,d=w[t];return{shot:i,sheet:{title:d.title,lines:a.slice(0,3),found:q(t,a[3]),strip:d.strip,note:a[4],seed:o,place:s,night:c,tonight:l,undrawn:l===`bed`?n(sn[u]??`wordBin`):void 0}}}function Y(e,t,n){let r=e.getContext(`2d`);e.width=M.w*n,e.height=M.h*n,r.scale(n,n),ct(r,t)}function X(e,t,n,r,i,a){if(t.undrawn)return;let[o,s]=dt(t.tonight);try{ut(e.getContext(`2d`),t,rn(n,o*r,s*r,i,a))}catch{}}function Z(e,t,n){e.save(),G(e,t);let r=tt(e,n,t);return e.restore(),r}function ln(e,t,n,r,i=[],a=K){let{sheet:o,shot:s}=J(e,t,n,i),c=document.createElement(`canvas`);return Y(c,o,a),X(c,o,s,a,t,n),Z(c.getContext(`2d`),o,r||n(`title`)),c}var Q=(e,t=``)=>{let n=document.createElement(e);return n.className=t,n},un;function dn(e,t,{lost:n,lang:r,tr:i,keep:a,tell:o,send:s}){let[c,u]=un??=[Q(`canvas`),Q(`canvas`)],f=u.getContext(`2d`),p=n.walks.filter(e=>e!==t),m=Q(`div`,`paper`),h=Q(`div`,`hung`),g=Q(`input`),_=Q(`i`,`caret`),v=Q(`span`,`hint`),y=Q(`div`,`feet`);c.setAttribute(`role`,`img`),u.setAttribute(`aria-hidden`,`true`),v.setAttribute(`aria-hidden`,`true`),v.textContent=i(`whoseName`),Object.assign(g,{type:`text`,value:n.name,maxLength:14,autocomplete:`off`,spellcheck:!1,enterKeyHint:`done`,dir:`auto`});for(let[e,t]of[[`aria-label`,i(`whoseName`)],[`autocorrect`,`off`],[`autocapitalize`,`words`]])g.setAttribute(e,t);let{sheet:b,shot:x}=J(t,r,i,p),S=!1,C=[],T=()=>document.activeElement===g,E=()=>g.value.trim(),D=()=>E()||i(`title`);function O(){u.width=M.w*K,u.height=M.h*K,f.scale(K,K);let e=T()?g.value:D(),{size:t,upTo:n}=Z(f,b,e),r=n(e.length),i=n(g.selectionEnd??e.length),{y:a}=se(b.tonight);h.classList.toggle(`empty`,!E()&&!T()),_.style.cssText=`left:${(M.w/2+(d(e)?r/2-i-3:i-r/2+1))/M.w*100}%;top:${(a-t*.82)/M.h*100}%;height:${t/M.h*100}%`}let k=()=>{c.setAttribute(`aria-label`,[`${b.title}: ${D()}.`,...b.lines,b.found].join(` `))};function A(){let t=se(b.tonight),n=(e,t)=>`${e/t*100}%`;e.style.setProperty(`--wall`,it(b)),h.style.transform=`rotate(${ce(b.seed,b.tonight)+(R(b.tonight)?Math.PI:0)}rad)`,g.style.cssText=`left:${n(t.x,M.w)};width:${n(t.w,M.w)};top:${n(t.y-t.h*.77,M.h)};height:${n(t.h,M.h)}`,v.style.top=n(t.y-22,M.h),k();for(let e of[c,u])e.width=M.w*K,e.height=M.h*K;C=[()=>{Y(c,b,K),O()},()=>{X(c,b,x,K,r,i)}];let a=()=>{m.isConnected&&C.length&&(C.shift()(),$(a))};$(a)}g.addEventListener(`input`,()=>{n.name=E(),d(g.value)&&l().then(O),O()}),g.addEventListener(`focus`,()=>{e.classList.add(`typing`),setTimeout(()=>{T()&&(g.setSelectionRange(0,g.value.length),O())}),R(b.tonight)&&(m.style.rotate=`180deg`);let t=matchMedia(`(pointer: coarse)`).matches?g.getBoundingClientRect().bottom-innerHeight*.5:0;m.style.translate=t>0?`0 ${-t}px`:``}),g.addEventListener(`blur`,()=>{k(),e.classList.remove(`typing`),m.style.translate=m.style.rotate=``,a(),O()});for(let e of[`select`,`keyup`,`pointerup`])g.addEventListener(e,()=>{T()&&O()});g.addEventListener(`keydown`,e=>{e.key===`Enter`&&g.blur()});let ee=()=>{if(S)return;g.blur(),S=!0;for(let e of C.splice(0))e();let e=Q(`canvas`),t=e.getContext(`2d`);e.width=c.width,e.height=c.height,t.drawImage(c,0,0),t.drawImage(u,0,0),s(e,`${w[r].share.replace(`{name}`,D())} ${on}`).catch(()=>{}).finally(()=>{S=!1})},j=()=>{t.turn++,t.said=void 0,{sheet:b,shot:x}=J(t,r,i,p),A(),a(),o([...b.lines,b.found].join(` `))};for(let[e,t,n]of[[`otherWords`,``,j],[`send`,`big`,ee]]){let r=Q(`button`,t);r.type=`button`,r.textContent=i(e),r.addEventListener(`click`,n),y.append(r)}h.append(g,_,v),m.append(c,u,h),e.append(m,y),d(n.name)&&l().then(O),A(),a()}var $=e=>{requestAnimationFrame(()=>{setTimeout(e)})};function er(e,{lost:t,lang:n,tr:r},i){let a=Math.min(2,devicePixelRatio||1)*150/M.w,o=t.walks.map(o=>{let s=Q(`li`),c=Q(`button`),l=Q(`canvas`),{sheet:u,shot:d}=J(o,n,r,t.walks.filter(e=>e!==o));return l.width=M.w*a,l.height=M.h*a,c.type=`button`,c.setAttribute(`aria-label`,[`${u.title}:`,...u.lines].join(` `)),c.addEventListener(`click`,()=>i(o)),l.setAttribute(`aria-hidden`,`true`),c.append(l),s.append(c),e.append(s),()=>{Y(l,u,a),X(l,u,d,a,n,r),Z(l.getContext(`2d`),u,t.name||r(`title`))}}),s=()=>{let t=e.isConnected?o.shift():void 0;t&&(t(),$(s))};$(s)}export{er as hangOnFridge,dn as openPoster,ln as poster,q as redLine};