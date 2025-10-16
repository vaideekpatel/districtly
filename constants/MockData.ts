import { Movie } from './Types';

interface MockData {
  nowShowing: Movie[];
  comingSoon: Movie[];
}

export const MOCK_DATA: MockData = {
  nowShowing: [
    {
      id: '1',
      title: 'Dune: Part Two',
      posterUrl: 'https://placehold.co/300x450/121212/FFFFFF?text=Dune+Two',
      rating: 8.9,
      genres: ['Sci-Fi', 'Adventure'],
      synopsis: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.'
    },
    {
      id: '2',
      title: 'The Art of Racing',
      posterUrl: 'https://placehold.co/300x450/121212/FFFFFF?text=Racing',
      rating: 8.2,
      genres: ['Drama', 'Sport'],
       synopsis: 'Through his bond with his owner, aspiring Formula One race car driver Denny, golden retriever Enzo learns that the techniques needed on the racetrack can also be used to successfully navigate the journey of life.'
    },
    {
      id: '3',
      title: 'Cyber Heist',
      posterUrl: 'https://placehold.co/300x450/121212/FFFFFF?text=Heist',
      rating: 7.5,
      genres: ['Action', 'Thriller'],
       synopsis: 'When a sophisticated cyber attack threatens global financial markets, a washed-up hacker is forced to team up with federal agents to prevent a catastrophe.'
    },
  ],
  comingSoon: [
    {
      id: '4',
      title: 'Project Titan',
      posterUrl: 'https://placehold.co/300x450/121212/FFFFFF?text=Titan',
      releaseDate: 'Oct 25',
       genres: ['Sci-Fi', 'Action'],
       synopsis: 'In a future where humanity is on the brink, a team of scientists must embark on a perilous journey to a distant moon, hoping to find a new home.'
    },
    {
      id: '5',
      title: 'Ocean\'s Whisper',
      posterUrl: 'https://placehold.co/300x450/121212/FFFFFF?text=Ocean',
      releaseDate: 'Nov 15',
       genres: ['Documentary'],
       synopsis: 'A deep-dive into the mesmerizing and fragile ecosystem of the world\'s coral reefs, and the urgent fight to save them.'
    },
    {
      id: '6',
      title: 'Echoes of a Hero',
      posterUrl: 'https://placehold.co/300x450/121212/FFFFFF?text=Echoes',
      releaseDate: 'Dec 01',
       genres: ['War', 'History'],
       synopsis: 'The untold story of a forgotten battalion whose bravery turned the tide of a critical battle during World War II.'
    },
  ],
};
