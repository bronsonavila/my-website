export type School = {
  id: string
  name: string
  note?: string // the school within a university
  credential: string
  year: string // year completed
}

// Newest first. Everything here appears on the resume.
export const education: School[] = [
  {
    id: 'devleague',
    name: 'DevLeague',
    credential: 'Certificate, Full-Stack Web Development',
    year: '2018'
  },
  {
    id: 'richardson',
    name: 'University of Hawaii at Manoa',
    note: 'William S. Richardson School of Law',
    credential: 'Juris Doctor, cum laude',
    year: '2010'
  },
  {
    id: 'hpu',
    name: 'Hawaii Pacific University',
    credential: 'B.A., Justice Administration, summa cum laude',
    year: '2007'
  }
]
