export type GoogleReview = {
  name: string;
  clinic: "Sector 53" | "Sector 57";
  date: string;          // static, e.g. "Oct 2026"
  doctors: ("ruchi" | "parmod")[];
  topic: string;
  quote: string;
};

export const googleReviews: GoogleReview[] = [
  {
    name: "Priyanka S.", clinic: "Sector 53", date: "Aug 2026", doctors: ["ruchi"], topic: "General care",
    quote: "Such a great experience! Dr. Ruchi is a fantastic doctor, and the staff is incredibly warm and welcoming. I also really appreciated how clean and hygienic the facility is.",
  },
  {
    name: "Shobita", clinic: "Sector 57", date: "Jul 2026", doctors: ["parmod"], topic: "Kids",
    quote: "The clinic is very clean and welcoming, and everything is well organized. The staff is polite. Dr. Parmod is very patient and gentle with the kids. He made the entire visit comfortable and stress-free. Highly recommend this clinic.",
  },
  {
    name: "Madhur B.", clinic: "Sector 53", date: "Oct 2026", doctors: ["ruchi"], topic: "General care",
    quote: "I had a great experience with Dr. Ruchi! She is incredibly gentle, patient, and articulate, and takes the time to explain everything clearly, which makes the whole process feel comfortable and reassuring. Highly recommend her to anyone looking for a caring and skilled dentist!",
  },
  {
    name: "Manish K.", clinic: "Sector 57", date: "Oct 2026", doctors: ["parmod"], topic: "Root canal",
    quote: "Luckily, I found Dr. Pramod on my very first try, and what a relief that was! He is incredibly patient, knowledgeable, and gentle with his approach. I've had root canal treatments before, but this was by far the least painful experience I've ever had.",
  },
  {
    name: "Aditya P.", clinic: "Sector 57", date: "Aug 2026", doctors: ["ruchi", "parmod"], topic: "Dental implants",
    quote: "Dr. Ruchi explained the entire implant procedure in detail and planned the treatment very carefully. Her expertise and attention to detail gave me complete confidence throughout the process. I would also like to thank Dr. Parmod for his professional approach and caring attitude.",
  },
  {
    name: "Priyanka B.", clinic: "Sector 53", date: "Oct 2026", doctors: ["parmod"], topic: "Wisdom tooth",
    quote: "I was extremely scared of getting the tooth extracted because of the pain. Dr. Pramod Gulia was very gentle, professional, and reassuring throughout the procedure. Thank you for making what I feared would be a painful experience so comfortable!",
  },
  {
    name: "Kenneth A.", clinic: "Sector 57", date: "Dec 2025", doctors: ["ruchi"], topic: "Family dentist",
    quote: "We've been with Dental Krafts Gurgaon for almost 2 years now and we can honestly say that we are truly satisfied with their service. Dr. Ruchi Goel is very professional and we are very happy to have her as our family dentist.",
  },
  {
    name: "Mohit K.", clinic: "Sector 53", date: "Oct 2026", doctors: [], topic: "Root canal",
    quote: "Earlier, other dentists had suggested extracting the tooth, but at Dentalkraft, the doctor explained that my tooth could be saved with a Root Canal Treatment. I'm really happy that I chose to get a second opinion here… most importantly, my natural tooth was saved.",
  },
  {
    name: "Bhavika", clinic: "Sector 57", date: "2025", doctors: [], topic: "Dental implants",
    quote: "I have heard from others that dental implants are a painful treatment, but trust me, they're not! I recently had implants done for my entire upper jaw and I didn't feel any pain during or after the surgery… now I can chew anything with confidence.",
  },
  {
    name: "Subhash S.", clinic: "Sector 53", date: "Apr 2026", doctors: [], topic: "Bridge and implant",
    quote: "I had come to Dental Kraft first time about 10 yrs back and got my new bridge fixed from them. It worked perfectly well all through… The entire treatment was perfectly done with truly exceptional professional expertise and very considerate personal attention.",
  },
  {
    name: "Simran B.", clinic: "Sector 53", date: "Oct 2026", doctors: [], topic: "Gum treatment",
    quote: "I really appreciated the doctors' attention to detail, modern equipment and transparent communication. I'm happy to get painless gum treatment from their GBT machine and my gum condition really improved, now no more bleeding.",
  },
  {
    name: "Ashwin G.", clinic: "Sector 57", date: "2022", doctors: [], topic: "Family care",
    quote: "I have been regularly visiting the doc for my mother's dental treatment. The treatment is successful. The staff is friendly. The doc is understanding and invests a lot of time. Totally recommending to all!",
  },
];
