import { getPresentation } from './projectPresentation.js';

// The case studies that carry the site, in the order a reviewer looking for a
// product or UI role should meet them. Copy is limited to facts already in the
// project records: no metric, client name or testimonial is added here.
const studies = {
  goldera: {
    name: 'GolderaPharm',
    oneLine: 'A pharmaceutical CRM built around three field roles: managers, supervisors and medical representatives.',
    year: '2026',
    cover: '/Golderapharm/Manager Dashboard.png',
    meta: [
      ['Role', 'UI/UX Designer'],
      ['Team', 'Client project, with the engineering team'],
      ['Timeline', 'Jan to May 2026'],
      ['Status', 'Client design, handed off'],
      ['Stack', 'Figma, design tokens']
    ],
    shortVersion: [
      ['The problem', 'One CRM had to serve managers who need aggregate visibility and representatives logging a visit in a clinic, on a tablet, sometimes with no connection.'],
      ['What I did', 'Designed three role-scoped dashboards on one component foundation, the visit-entry drawer, and the edge states around both.'],
      ['What happened', 'About 50 screens and a component library went to engineering. What the client shipped in production is theirs to report.']
    ],
    context: [
      'GolderaPharm is an enterprise CRM for pharmaceutical field teams: doctors, visits, planning, targets and sample distribution. Managers, supervisors and medical representatives each open it to do a different job, and each was previously served by the same generic dashboard.',
      'Two constraints shaped most of the work. Sample distribution and visit confirmations needed an audit trail the interface could not fake, and the engineering team needed maximum component reuse, so no role could get charts of its own. Representatives also logged visits in hospital basements, which meant the entry flow had to survive a dropped connection.'
    ],
    decisions: [
      {
        what: 'Three role-scoped dashboards instead of one dashboard of toggleable widgets',
        why: 'A representative needs speed and a manager needs aggregation. Toggles made both slower and pushed the same clutter onto everyone.',
        gave: 'Three layout templates to maintain instead of one, which is a real cost for the client team.'
      },
      {
        what: 'An auto-saving slide-over drawer for visit entry',
        why: 'The doctor list stays visible behind the drawer, so a representative keeps the context of who they just saw.',
        gave: 'Usable width for long notes on a phone. Detailed entries are harder there.'
      }
    ],
    result: {
      shipped: 'About 50 screens, a reusable Figma component library and developer handoff.',
      changed: 'The design was handed to the client engineering team. I have no production data from it, so there are no numbers here.',
      next: 'Compare visit-entry completion time, error rate and recovery across real field tasks, on a tablet, in daylight.'
    },
    nextWhy: 'Another dense workflow, this time with generated content that has to be reviewed before anyone trusts it.'
  },

  smartmeet: {
    name: 'SmartMeet',
    oneLine: 'An AI meeting workspace that turns a live conversation into decisions and tasks a team confirms, built as my ITI graduation project.',
    year: '2026',
    cover: '/smartmeet-pages/Codex Image Aug 17, 2026, 06_29_53 PM.png',
    meta: [
      ['Role', 'UI/UX and front-end'],
      ['Team', 'Graduation project team'],
      ['Timeline', '2026, four months'],
      ['Status', 'Developed prototype'],
      ['Stack', 'Vue 3, Node.js, Figma']
    ],
    shortVersion: [
      ['The problem', 'Meeting notes, decisions and action items get lost across tools, and a raw transcript is not the answer either.'],
      ['What I did', 'Designed the review workspace, the task confirmation step and the states around slow AI responses, then built the front end in Vue.'],
      ['What happened', 'It stayed a prototype. Nothing shipped to users, so there is no outcome to claim beyond the interface itself.']
    ],
    context: [
      'SmartMeet takes a live meeting, generates a summary, and asks the team to confirm the tasks it extracted before they land on a board. It was the ITI capstone, built with a team over four months.',
      'Latency shaped the design more than any other constraint: summarisation calls took three to five seconds per payload, and a screen that looked frozen would have read as a broken product. Multi-tenant isolation added a second constraint on what the interface could show and when.'
    ],
    decisions: [
      {
        what: 'Review in a split workspace instead of a single generated page',
        why: 'Generated content is easier to check next to the decisions and actions it came from.',
        gave: 'Space on smaller laptops, where several panels compete.'
      },
      {
        what: 'An explicit confirmation step before a task reaches the board',
        why: 'A team will not keep using a board that fills itself with things nobody agreed to.',
        gave: 'One more click per task, which I accepted on purpose.'
      }
    ],
    result: {
      shipped: 'A Figma prototype and a working Vue front end, built as a graduation project.',
      changed: 'Nothing shipped to users. It is a prototype and I am not going to dress it up as a launch.',
      next: 'Test task review time, correction effort and confirmation success with real meeting participants.'
    },
    nextWhy: 'From a prototype to a client site I designed and built, where the form has to work when something fails.'
  },

  vactives: {
    name: 'VActives Agency',
    oneLine: 'A recruitment agency site, designed and built, where an employer goes from the offer to a hiring brief the agency can answer.',
    year: '2026',
    cover: '/vactives/home-desktop.jpg',
    meta: [
      ['Role', 'UI/UX and front-end'],
      ['Team', 'Solo design and build, client brand assets'],
      ['Timeline', 'Aug to Oct 2026'],
      ['Status', 'Live at vactives.com'],
      ['Stack', 'Vue 3, GSAP, Vercel, Resend']
    ],
    liveUrl: 'https://www.vactives.com/',
    shortVersion: [
      ['The problem', 'An agency site has one job: get an employer from the offer to a brief specific enough to answer properly.'],
      ['What I did', 'Designed and built three pages, a filterable role catalogue, and a hiring form that handles failure and duplicate submissions.'],
      ['What happened', 'It is live at vactives.com. Enquiry quality is not measured yet, so there are no numbers here.']
    ],
    context: [
      'VActives places remote professionals with businesses. The site explains the offer, lets an employer find a role that fits, and collects a brief with enough detail for a useful reply.',
      'The hard part was not the layout. An enquiry can fail, be clicked twice, or reach the agency while the visitor confirmation email does not, so the interface had to reflect what actually happened instead of showing a green tick and hoping.'
    ],
    decisions: [
      {
        what: 'A public site with one enquiry form instead of an account-based portal',
        why: 'The first conversation should not need a login.',
        gave: 'Candidate matching and the rest of the recruitment process stay with the agency, outside the site.'
      },
      {
        what: 'A structured brief with role and working-hour choices instead of a message box',
        why: 'A business often needs several roles with different schedules, and the agency needs that in a form it can act on.',
        gave: 'Final scope and pricing still need a follow-up conversation.'
      },
      {
        what: 'Treat submission as a state machine, not a success message',
        why: 'Server validation, idempotency and separate emails mean the screen can tell the truth about what happened.',
        gave: 'Server configuration and two external services to keep working.'
      }
    ],
    result: {
      shipped: 'Three responsive pages, a role catalogue, protected forms with server validation, branded email and a production deployment.',
      changed: 'The site is live at vactives.com. I have no enquiry or traffic figures to publish, and I would rather show none than invent them.',
      next: 'Track how employers reach a role and complete a brief, and compare enquiry quality with the ones that arrive cold.'
    },
    nextWhy: 'The same care about what someone needs before they commit, for a patient choosing a doctor rather than an employer choosing a role.'
  },

  wecare: {
    name: 'WeCare',
    oneLine: 'A mobile booking experience for choosing a doctor, designed as a solo exploration of a decision people make while worried.',
    year: '2024',
    cover: '/WeCare/Home.png',
    meta: [
      ['Role', 'UI/UX Designer'],
      ['Team', 'Solo'],
      ['Timeline', 'Two months, 2024'],
      ['Status', 'Figma prototype'],
      ['Stack', 'Figma, iOS patterns']
    ],
    shortVersion: [
      ['The problem', 'Choosing a doctor is hard when credentials, fees and availability are spread across the screen or missing.'],
      ['What I did', 'Rebuilt discovery, doctor detail and a three-step booking flow so each step carries one decision.'],
      ['What happened', 'A Figma prototype. No build, no users, no measured result.']
    ],
    context: [
      'WeCare covers the path from finding a specialist to confirming an appointment: search, doctor detail, slot choice, payment and the handover to a telehealth call.',
      'Two constraints: 44px touch targets and readable body text, because people use this while worried, and enough medical detail to build trust without turning a search result into a wall of text.'
    ],
    decisions: [
      {
        what: 'A three-step booking wizard instead of one long form',
        why: 'An anxious person should hold one decision at a time.',
        gave: 'Two extra transitions between steps.'
      },
      {
        what: 'Consultation fees on the search card, beside the rating',
        why: 'Price is part of the decision, and hiding it until checkout moves the drop-off later rather than removing it.',
        gave: 'Space on the card, which pushed other detail down.'
      }
    ],
    result: {
      shipped: 'Twenty-plus mobile screens covering discovery through booking.',
      changed: 'Nothing shipped. It is a UX exploration, not a built product.',
      next: 'Run doctor selection and booking as tasks, including an unavailable slot and a failed payment, and watch where people stop.'
    },
    nextWhy: 'Back to enterprise work, where three roles have to share one system without any of them feeling like a guest.'
  }
};

export const caseStudyOrder = ['goldera', 'smartmeet', 'vactives', 'wecare'];

export const caseStudies = Object.fromEntries(
  caseStudyOrder.map(id => {
    const look = getPresentation(id);
    return [id, {
      id,
      ...studies[id],
      type: look.type,
      stage: look.stage,
      screens: look.screens,
      mobile: look.mobile || false
    }];
  })
);

export function getStudy(id) {
  return Object.hasOwn(caseStudies, id) ? caseStudies[id] : null;
}

export function nextStudy(id) {
  const index = caseStudyOrder.indexOf(id);
  return caseStudies[caseStudyOrder[(index + 1) % caseStudyOrder.length]];
}

export function prevStudy(id) {
  const index = caseStudyOrder.indexOf(id);
  return caseStudies[caseStudyOrder[(index - 1 + caseStudyOrder.length) % caseStudyOrder.length]];
}
