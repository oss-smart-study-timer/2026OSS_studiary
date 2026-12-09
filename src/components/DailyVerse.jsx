import { useEffect, useState } from "react";
import axios from "axios";

const verses = [
  { book: "PRO", chapter: 1, verse: 7 },
  { book: "PRO", chapter: 2, verse: 6 },
  { book: "PRO", chapter: 4, verse: 7 },
  { book: "PRO", chapter: 18, verse: 15 },
  { book: "JAS", chapter: 1, verse: 5 },
  { book: "DAN", chapter: 1, verse: 17 },
  { book: "2TI", chapter: 2, verse: 15 },
  { book: "PSA", chapter: 119, verse: 105 },
  { book: "COL", chapter: 3, verse: 23 },
  { book: "ECC", chapter: 9, verse: 10 },
  { book: "ROM", chapter: 12, verse: 11 },
  { book: "PRO", chapter: 21, verse: 5 },
  { book: "1CO", chapter: 10, verse: 31 },
  { book: "PHP", chapter: 4, verse: 6 },
  { book: "1PE", chapter: 5, verse: 7 },
  { book: "MAT", chapter: 6, verse: 34 },
  { book: "ISA", chapter: 41, verse: 10 },
  { book: "2TI", chapter: 1, verse: 7 },
  { book: "JOS", chapter: 1, verse: 9 },
  { book: "PHP", chapter: 4, verse: 13 },
  { book: "ISA", chapter: 40, verse: 31 },
  { book: "GAL", chapter: 6, verse: 9 },
  { book: "HEB", chapter: 12, verse: 1 },
  { book: "2CO", chapter: 12, verse: 9 },
  { book: "PSA", chapter: 46, verse: 1 },
  { book: "MAT", chapter: 11, verse: 28 },
  { book: "PRO", chapter: 16, verse: 3 },
  { book: "PRO", chapter: 16, verse: 9 },
  { book: "PSA", chapter: 90, verse: 12 },
  { book: "ECC", chapter: 3, verse: 1 }
];

export default function DailyVerse() {
  const [verse, setVerse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVerse = async () => {
      const today = verses[new Date().getDate() % verses.length];
      try {
        const response = await axios.get(
          "https://bible-api.com/data/korean/" + today.book + "/" + today.chapter
        );
        const list = response.data.verses;
        for (let i = 0; i < list.length; i++) {
          if (list[i].verse === today.verse) {
            setVerse(list[i]);
          }
        }
      } catch (e) {
        console.log(e.message);
      }
      setLoading(false);
    };
    loadVerse();
  }, []);

  let text = "";
  let reference = "";
  if (loading) {
    text = "불러오는 중...";
  } else if (verse) {
    text = verse.text.trim();
    reference = verse.book + " " + verse.chapter + ":" + verse.verse;
  } else {
    text = "여호와는 나의 목자시니 내가 부족함이 없으리로다";
    reference = "시편 23:1";
  }

  return (
    <section className="focus-note-card">
      <span className="kicker">TODAY'S VERSE</span>
      <h3>{text}</h3>
      <p>{reference}</p>
    </section>
  );
}