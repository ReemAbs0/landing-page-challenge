import roomInnerPeace from '../assets/images/room-inner-peace.jpg'
import roomWhite from '../assets/images/room-white.jpg'
import roomPartial from '../assets/images/room-partial.jpg'
import Button from './Button'
import { ArrowRightIcon, ChevronRightIcon } from './Icons'
import './RoomInspiration.css'

function RoomInspiration() {
  return (
    <section className="rooms">
      <div className="rooms__text container">
        <h2>50+ Beautiful rooms inspiration</h2>
        <p>
          Our designer already made a lot of beautiful prototype of rooms
          that inspire you
        </p>
        <Button variant="solid">Explore More</Button>
      </div>

      <div className="rooms__gallery">
        <div className="rooms__slide rooms__slide--main">
          <img src={roomInnerPeace} alt="Bed room inspiration named Inner Peace" />
          <div className="rooms__caption">
            <div className="rooms__caption-text">
              <span className="rooms__caption-eyebrow">01 &mdash; Bed Room</span>
              <h3>Inner Peace</h3>
            </div>
            <span className="rooms__caption-arrow">
              <ArrowRightIcon stroke="#fff" />
            </span>
          </div>
        </div>

        <div className="rooms__slide rooms__slide--second">
          <img src={roomWhite} alt="Bright white dining nook" />
          <button type="button" className="rooms__nav" aria-label="Next room">
            <ChevronRightIcon />
          </button>
          <div className="rooms__dots">
            <span className="is-active" />
            <span />
            <span />
            <span />
          </div>
        </div>

        <div className="rooms__slide rooms__slide--peek">
          <img src={roomPartial} alt="" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}

export default RoomInspiration
