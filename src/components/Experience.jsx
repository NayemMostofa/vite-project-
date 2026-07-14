import React, { useState } from 'react'
import Experiance from '../assets/Figure 7.png'
import SecHead from './SecHead'
import Container from './Container'
import plus from '../assets/Plus.png'
import minus from '../assets/Minus.png'

const faqs = [
  {
    question: 'How does the complete event register process actually work?',
    answer:
      'Our event is designed with flexible scheduling, allowing you to move between halls, select sessions that interest you most, and customize your learning experience throughout the day.'
  },
  {
    question: 'Where is the main event venue located precisely?',
    answer: 'The main venue is in downtown (address to be announced). Exact directions and parking details will be sent with your registration confirmation.'
  },
  {
    question: 'Can attendees freely switch between sessions and tracks?',
    answer: 'Yes — attendees can move between sessions and tracks unless a specific session is marked as capacity-limited.'
  },
  {
    question: 'Does the event provide virtual participation options online?',
    answer: 'We offer selected sessions online via live stream. Full virtual access info will be posted on the event schedule.'
  },
  {
    question: 'What is the event refund and cancellation policy?',
    answer: 'Refunds are available up to 14 days before the event; see the registration page for full terms.'
  }
]

const Experience = () => {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <div className="py-25">
      <Container>
        <div className="flex gap-11">
          <div className="w-1/2">
            <img src={Experiance} alt="Experience" className="w-full h-auto" />
          </div>

          <div className="w-1/2 py-11.25">
            <SecHead
              title="FAQ's"
              heading="What our customers say about their experience"
              className="mb-8.75"
            />

            <div className="flex flex-col gap-7.5">
              {faqs.map((item, idx) => (
                <div key={idx} className="bg-[#f6f6f7] rounded-[20px] overflow-hidden">
                  <div className="flex items-center justify-between py-5.75 px-6.25">
                    <p className="text-[18px] font-semibold text-black">{idx + 1}. {item.question}</p>

                    <button
                      onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                      aria-expanded={openIndex === idx}
                      aria-controls={`faq-content-${idx}`}
                      className="ml-4"
                    >
                      <img src={openIndex === idx ? minus : plus} alt={openIndex === idx ? 'Collapse' : 'Expand'} />
                    </button>
                  </div>

                  <div id={`faq-content-${idx}`} className={`${openIndex === idx ? 'block' : 'hidden'} px-6.25 pb-6.25`}> 
                    <p className="text-[#737681] leading-[25.6px]">{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Experience
