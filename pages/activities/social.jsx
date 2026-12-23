// pages/activities/social.jsx
import ActivityLayout from '../../components/ActivityLayout'
import Gallery from '../../components/Gallery'
import { photos } from '../../utils/photos'

const galleries = {
  coffeeHour: photos('social', [
    ['coffee-1.JPEG', 'Coffee Hour in the atrium, seen from above'],
    ['coffee-2.JPEG', 'Students chatting around a table at Coffee Hour'],
    ['coffee-3.JPEG', 'Boxes of coffee set out on a table'],
    ['coffee-4.JPEG', 'Students sitting around a table in the atrium'],
  ]),
  paintNight: photos('social', [
    ['paint-1.jpg', 'Students decorating cookies together'],
    ['paint-2.jpg', 'A table of Halloween cookies and frosting, seen from above'],
    ['paint-3.jpeg', 'Students painting ornaments in the atrium'],
    ['paint-4.jpeg', 'A plate of painted holiday ornaments'],
  ]),
  gameNight: photos('social', [
    ['game-1.JPEG', 'Students waiting for Game Night to start'],
    ['game-2.JPEG', 'Players in the middle of a card game'],
    ['game-3.JPEG', 'A full classroom on Trivia Night'],
    ['game-4.JPEG', 'Players waving at the end of Game Night'],
  ]),
  picnic: photos('social', [
    ['picnic-1.JPEG', 'Friends posing at a picnic table under a park shelter'],
    ['picnic-2.JPEG', 'Organizers behind the food table at the picnic'],
    ['picnic-3.JPEG', 'Students serving themselves food at the picnic'],
    ['picnic-4.JPEG', 'A group photo under the park shelter'],
  ]),
  holidays: photos('social', [
    ['holiday-1.JPEG', 'A selfie at Holi with faces covered in colored powder'],
    ['holiday-2.JPEG', 'Students in color-splashed shirts at Holi'],
    ['holiday-3.JPEG', 'Red envelopes laid out for Lunar New Year'],
    ['holiday-4.JPEG', 'Three students eating dumplings together'],
  ]),
  additional: photos('social', [
    ['additional-1.JPEG', 'Students gathered around a bonfire at night'],
    ['additional-2.JPEG', 'Four students holding small treat bags'],
    ['additional-3.JPEG', 'Friendsgiving dishes spread along a table'],
    ['additional-4.JPEG', 'GSO members standing together in front of a park shelter'],
  ]),
}

export default function Social() {
  return (
    <ActivityLayout
      title="Social and Cultural Events"
      photo={galleries.holidays[1]}
      intro="The GSO organizes a wide variety of social and cultural events throughout the year to bring the graduate community together and make life at Purdue more fun."
    >
      <div className="actSection">
        <h2>Coffee Hour</h2>
        <p>
          The GSO organizes Coffee Hours every month in the atrium featuring a
          relaxing atmosphere, free coffee, and great conversations. Occasionally
          the coffee is accompanied with tea or hot chocolate!
        </p>
        <Gallery photos={galleries.coffeeHour} />
      </div>

      <div className="actSection">
        <h2>Paint Nights</h2>
        <p>
          The GSO hosts activities for graduate students to bring out their inner
          artists. Whether it is painting on a canvas or decorating a cookie with
          frosting, it is always a good time.
        </p>
        <Gallery photos={galleries.paintNight} />
      </div>

      <div className="actSection">
        <h2>Game Night</h2>
        <p>
          We regularly conduct Trivia and Game Nights with exciting prizes for
          the winners. A great way to unwind and get to know fellow grad
          students outside the lab.
        </p>
        <Gallery photos={galleries.gameNight} />
      </div>

      <div className="actSection">
        <h2>Cultural Picnic</h2>
        <p>
          Every semester, the GSO organizes a picnic at one of the local parks to celebrate
          the diversity of our community. It is a great opportunity to enjoy the outdoors,
          share delicious food, and have fun with the ChE community.
        </p>
        <Gallery photos={galleries.picnic} />
      </div>

      <div className="actSection">
        <h2>Cultural Holiday Celebrations</h2>
        <p>
          Across the year, the GSO also conducts a variety of events
          commemorating cultural holidays, such as Lunar New Year and Holi.
          These events are a great way to celebrate the diversity of our community.
        </p>
        <Gallery photos={galleries.holidays} />
      </div>

      <div className="actSection">
        <h2>Additional Events</h2>
        <p>
          Across the year, the GSO also conducts a variety of fun events
          including s&rsquo;mores under the stars, Friendsgiving, ice skating,
          and much more. Check the GSO calendar for upcoming events!
        </p>
        <Gallery photos={galleries.additional} />
      </div>
      
    </ActivityLayout>
  )
}
