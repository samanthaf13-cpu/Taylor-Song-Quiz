import React, { useEffect, useState } from "react";
import { db } from "./firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import coversBackground from "../532000989_766222399225746_2544275414563785211_n.jpg";

// TEMP SONG LIST (we’ll expand later)
const songs = [
  // 🎤 Debut
  "Tim McGraw",
  "Picture To Burn",
  "Teardrops On My Guitar",
  "A Place in This World",
  "Cold As You",
  "The Outside",
  "Tied Together with a Smile",
  "Stay Beautiful",
  "Should've Said No",
  "Mary's Song (Oh My My My)",
  "Our Song",
  "I'm Only Me When I'm With You",
  "Invisible",
  "A Perfectly Good Heart",

  // 🌟 Fearless (standard + deluxe + vault)
  "Fearless",
  "Fifteen",
  "Love Story",
  "Hey Stephen",
  "White Horse",
  "You Belong With Me",
  "Breathe",
  "Tell Me Why",
  "You're Not Sorry",
  "The Way I Loved You",
  "Forever & Always",
  "The Best Day",
  "Change",
  "Jump Then Fall",
  "Untouchable",
  "Come In With The Rain",
  "Superstar",
  "The Other Side Of The Door",
  "Today Was A Fairytale",
  "You All Over Me",
  "Mr. Perfectly Fine",
  "We Were Happy",
  "That's When",
  "Don't You",
  "Bye Bye Baby",

  // 💜 Speak Now (standard + deluxe + vault)
  "Mine",
  "Sparks Fly",
  "Back To December",
  "Speak Now",
  "Dear John",
  "Mean",
  "The Story Of Us",
  "Never Grow Up",
  "Enchanted",
  "Better Than Revenge",
  "Innocent",
  "Haunted",
  "Last Kiss",
  "Long Live",
  "Ours",
  "If This Was A Movie",
  "Superman",
  "Electric Touch",
  "When Emma Falls In Love",
  "I Can See You",
  "Castles Crumbling",
  "Foolish One",
  "Timeless",

  // 🔴 Red (standard + deluxe + vault)
  "State of Grace",
  "Red",
  "Treacherous",
  "I Knew You Were Trouble",
  "All Too Well",
  "22",
  "I Almost Do",
  "We Are Never Ever Getting Back Together",
  "Stay Stay Stay",
  "The Last Time",
  "Holy Ground",
  "Sad Beautiful Tragic",
  "The Lucky One",
  "Everything Has Changed",
  "Starlight",
  "Begin Again",
  "The Moment I Knew",
  "Come Back... Be Here",
  "Girl At Home",
  "Better Man",
  "Babe",
  "Message In A Bottle",
  "Nothing New",
  "Run",
  "Forever Winter",
  "The Very First Night",

  // 🏙 1989 (standard + deluxe + vault)
  "Welcome To New York",
  "Blank Space",
  "Style",
  "Out Of The Woods",
  "All You Had To Do Was Stay",
  "Shake It Off",
  "I Wish You Would",
  "Bad Blood",
  "Wildest Dreams",
  "How You Get The Girl",
  "This Love",
  "I Know Places",
  "Clean",
  "Wonderland",
  "You Are In Love",
  "Slut!",
  "Say Don't Go",
  "Now That We Don't Talk",
  "Suburban Legends",
  "Is It Over Now?",

// 🖤 Reputation
  "...Ready For It?",
  "End Game",
  "I Did Something Bad",
  "Don't Blame Me",
  "Delicate",
  "Look What You Made Me Do",
  "So It Goes...",
  "Gorgeous",
  "Getaway Car",
  "King Of My Heart",
  "Dancing With Our Hands Tied",
  "Dress",
  "This Is Why We Can't Have Nice Things",
  "Call It What You Want",
  "New Year's Day",

  // 💖 Lover
  "I Forgot That You Existed",
  "Cruel Summer",
  "Lover",
  "The Man",
  "The Archer",
  "I Think He Knows",
  "Miss Americana & The Heartbreak Prince",
  "ME!",
  "You Need to Calm Down",
  "Paper Rings",
  "Cornelia Street",
  "Death By A Thousand Cuts",
  "London Boy",
  "Soon You'll Get Better",
  "False God",
  "Afterglow",
  "It's Nice To Have A Friend",
  "Daylight",


    // 🌿 folklore
  "the 1",
  "cardigan",
  "the last great american dynasty",
  "exile",
  "my tears ricochet",
  "mirrorball",
  "seven",
  "august",
  "this is me trying",
  "illicit affairs",
  "invisible string",
  "mad woman",
  "epiphany",
  "betty",
  "peace",
  "hoax",
  "the lakes",

    // 🍂 evermore
  "willow",
  "champagne problems",
  "gold rush",
  "tolerate it",
  "no body, no crime",
  "happiness",
  "dorothea",
  "coney island",
  "ivy",
  "cowboy like me",
  "long story short",
  "marjorie",
  "closure",
  "evermore",
  "right where you left me",
  "it's time to go",

    // 🌙 Midnights
  "Lavender Haze",
  "Maroon",
  "Anti-Hero",
  "Snow On The Beach",
  "You're On Your Own, Kid",
  "Midnight Rain",
  "Question...?",
  "Vigilante Shit",
  "Bejeweled",
  "Labyrinth",
  "Karma",
  "Sweet Nothing",
  "Mastermind",
  "The Great War",
  "Bigger Than The Whole Sky",
  "Paris",
  "High Infidelity",
  "Glitch",
  "Would've, Could've, Should've",
  "Dear Reader",
  "You're Losing Me (From The Vault)",
  "Hits Different",

    // TTPD
  "Fortnight",
  "The Tortured Poets Department",
  "My Boy Only Breaks His Favorite Toys",
  "Down Bad",
  "So Long, London",
  "But Daddy I Love Him",
  "Fresh Out the Slammer",
  "Florida!!!",
  "Guilty as Sin?",
  "Who's Afraid of Little Old Me?",
  "I Can Fix Him (No Really I Can)",
  "loml",
  "I Can Do It With a Broken Heart",
  "The Smallest Man Who Ever Lived",
  "The Alchemy",
  "Clara Bow",
  "The Black Dog",
  "imgonnagetyouback",
  "The Albatross",
  "Chloe or Sam or Sohpia or Marcus",
  "How Did it End?",
  "So High School",
  "I Hate It Here",
  "thanK you aiMee",
  "I Look in People's Windows",
  "The Prophecy",
  "Cassandra",
  "Peter",
  "The Bolter",
  "Robin",
  "The Manuscript",

    // 🎭 The Life of a Showgirl (custom album section)
  "The Fate of Ophelia",
  "Elizabeth Taylor",
  "Opalite",
  "Father Figure",
  "Eldest Daughter",
  "Ruin The Friendship",
  "Actually Romantic",
  "Wi$h Li$t",
  "Wood",
  "CANCELLED!",
  "Honey",
  "The Life of a Showgirl",

  // Others
  "Carolina",
  "Only the Young",
  "Beautiful Ghosts",
  "I Don't Want to Live Forever",
  "All Of The Girls You Loved Before",
  "Crazier",
  "Two Is Better Than One",
  'Ronan',
  "Eyes Open",
  "Safe & Sound",
  "Sweeter than Fiction"
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function App() {
  const [name, setName] = useState("");
  const [draftName, setDraftName] = useState("");
  const [isInitialized, setIsInitialized] = useState(false);
  const [roundSongs, setRoundSongs] = useState([]);
  const [ranking, setRanking] = useState([]);
  const [scores, setScores] = useState({});
  const [appearances, setAppearances] = useState({});
  const [rankedSongs, setRankedSongs] = useState({});
  const [skipCounts, setSkipCounts] = useState({});
  const [eliminatedSongs, setEliminatedSongs] = useState({});
  const [seenCounts, setSeenCounts] = useState({});
  const [phase, setPhase] = useState("screening");
  const [done, setDone] = useState(false);
  const [leaderboard, setLeaderboard] = useState([]);

  const SONGS_PER_ROUND = 6;
  const POSITION_POINTS = [16, 10, 5, 0, -6, -12];
  const ELIMINATION_SKIPS = 2;
  const SCREENING_TARGET_POOL = 30;
  const REFINE_MIN_SEEN = 3;
  const progressPercent = (() => {
    if (phase === "screening") {
      const eliminatedCount = songs.filter((song) => eliminatedSongs[song]).length;
      return (eliminatedCount / songs.length) * 100;
    }

    const candidateSongs = songs.filter(
      (song) => rankedSongs[song] && !eliminatedSongs[song],
    );
    if (candidateSongs.length === 0) return 100;
    const progressTotal = candidateSongs.reduce(
      (sum, song) => sum + Math.min((seenCounts[song] || 0) / REFINE_MIN_SEEN, 1),
      0,
    );
    return (progressTotal / candidateSongs.length) * 100;
  })();

  const pageStyle = {
    minHeight: "100vh",
    backgroundColor: "#f5f3ff",
    backgroundImage: `linear-gradient(rgba(253, 242, 255, 0.62), rgba(238, 242, 255, 0.7)), url(${coversBackground})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    padding: "20px 16px 32px",
    fontFamily: "Inter, system-ui, -apple-system, sans-serif",
    color: "#1f2937",
    position: "relative",
    overflow: "hidden",
  };

  const cardStyle = {
    maxWidth: 680,
    margin: "0 auto",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 20,
    padding: 16,
    boxShadow: "0 12px 30px rgba(79, 70, 229, 0.12)",
    position: "relative",
    zIndex: 1,
  };

  const titleStyle = {
    marginTop: 0,
    marginBottom: 8,
    color: "#111827",
    fontFamily: '"Helvetica Neue", "Avenir Next", "Century Gothic", sans-serif',
    fontWeight: 300,
    letterSpacing: "1.2px",
  };

  const getAnalyticsList = (entry) => {
    if (Array.isArray(entry.topThirty) && entry.topThirty.length > 0) {
      return entry.topThirty;
    }
    if (Array.isArray(entry.topTen) && entry.topTen.length > 0) {
      return entry.topTen;
    }
    return [];
  };
  const validResults = leaderboard.filter((entry) => getAnalyticsList(entry).length > 0);
  const uniqueSongsInResults = new Set();
  const topTenFrequency = {};
  const weightedPopularity = {};
  const topOneFrequency = {};
  const albumFrequency = {};
  const songRankSums = {};
  const songRankCounts = {};

  const ALBUM_RANGES = [
    { name: "Debut", start: 0, end: 13 },
    { name: "Fearless", start: 14, end: 38 },
    { name: "Speak Now", start: 39, end: 61 },
    { name: "Red", start: 62, end: 88 },
    { name: "1989", start: 89, end: 109 },
    { name: "reputation", start: 110, end: 124 },
    { name: "Lover", start: 125, end: 142 },
    { name: "folklore", start: 143, end: 159 },
    { name: "evermore", start: 160, end: 175 },
    { name: "Midnights", start: 176, end: 198 },
    { name: "TTPD", start: 199, end: 229 },
    { name: "The Life of a Showgirl", start: 230, end: 241 },
    { name: "Other", start: 242, end: 252 },
  ];

  const getAlbumForSong = (song) => {
    const idx = songs.indexOf(song);
    if (idx < 0) return "Unknown";
    const match = ALBUM_RANGES.find((range) => idx >= range.start && idx <= range.end);
    return match ? match.name : "Unknown";
  };

  validResults.forEach((entry) => {
    const analyticsList = getAnalyticsList(entry);
    const topOneSong = analyticsList[0];
    if (topOneSong) {
      topOneFrequency[topOneSong] = (topOneFrequency[topOneSong] || 0) + 1;
    }

    analyticsList.forEach((song, idx) => {
      uniqueSongsInResults.add(song);
      topTenFrequency[song] = (topTenFrequency[song] || 0) + 1;
      weightedPopularity[song] =
        (weightedPopularity[song] || 0) + (analyticsList.length - idx);
      songRankSums[song] = (songRankSums[song] || 0) + (idx + 1);
      songRankCounts[song] = (songRankCounts[song] || 0) + 1;
      const album = getAlbumForSong(song);
      albumFrequency[album] = (albumFrequency[album] || 0) + 1;
    });
  });

  const mostPopularSongs = Object.entries(topTenFrequency)
    .sort((a, b) => {
      if (b[1] !== a[1]) return b[1] - a[1];
      return (weightedPopularity[b[0]] || 0) - (weightedPopularity[a[0]] || 0);
    })
    .slice(0, 10);
  const mostCommonTopOne = Object.entries(topOneFrequency).sort((a, b) => b[1] - a[1])[0];
  const mostPopularAlbums = Object.entries(albumFrequency)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const consensusFavorites = Object.keys(songRankCounts)
    .map((song) => {
      const count = songRankCounts[song];
      const avgRank = songRankSums[song] / count;
      const popularityRatio = validResults.length > 0 ? count / validResults.length : 0;
      // Lower average rank is better; high count is better.
      const consensusScore = (11 - avgRank) * (0.6 + popularityRatio);
      return { song, count, avgRank, consensusScore };
    })
    .filter((entry) => entry.count >= Math.max(2, Math.ceil(validResults.length * 0.2)))
    .sort((a, b) => b.consensusScore - a.consensusScore)
    .slice(0, 5);
  const hiddenGems = Object.keys(songRankCounts)
    .map((song) => {
      const count = songRankCounts[song];
      const avgRank = songRankSums[song] / count;
      return { song, count, avgRank };
    })
    .filter(
      (entry) =>
        entry.count >= 2 &&
        entry.count <= Math.max(3, Math.floor(validResults.length * 0.35)) &&
        entry.avgRank <= 4.5,
    )
    .sort((a, b) => a.avgRank - b.avgRank)
    .slice(0, 5);
  const albumSpreadPerUser = validResults
    .map((entry) => {
      const albums = new Set(getAnalyticsList(entry).map((song) => getAlbumForSong(song)));
      return { name: entry.name || "Anonymous Swiftie", spread: albums.size };
    })
    .sort((a, b) => b.spread - a.spread);
  const totalRankedVotes = validResults.reduce(
    (sum, entry) => sum + getAnalyticsList(entry).length,
    0,
  );

  useEffect(() => {
    const initialScores = {};
    const initialAppearances = {};
    const initialRankedSongs = {};
    const initialSkipCounts = {};
    const initialEliminatedSongs = {};
    const initialSeenCounts = {};
    songs.forEach((s) => {
      initialScores[s] = 0;
      initialAppearances[s] = 0;
      initialRankedSongs[s] = false;
      initialSkipCounts[s] = 0;
      initialEliminatedSongs[s] = false;
      initialSeenCounts[s] = 0;
    });
    setScores(initialScores);
    setAppearances(initialAppearances);
    setRankedSongs(initialRankedSongs);
    setSkipCounts(initialSkipCounts);
    setEliminatedSongs(initialEliminatedSongs);
    setSeenCounts(initialSeenCounts);
    setRoundSongs(shuffle(songs).slice(0, SONGS_PER_ROUND));
    setIsInitialized(true);
    loadLeaderboard();
  }, []);

  useEffect(() => {
    if (isInitialized && !done && roundSongs.length === 0) {
      finish();
    }
  }, [roundSongs, done, isInitialized]);

  const loadLeaderboard = async () => {
    const snap = await getDocs(collection(db, "results"));
    setLeaderboard(snap.docs.map((d) => d.data()));
  };

  const submitRanking = () => {
    const updated = { ...scores };
    const updatedAppearances = { ...appearances };
    const updatedRankedSongs = { ...rankedSongs };
    const updatedSkipCounts = { ...skipCounts };
    const updatedEliminatedSongs = { ...eliminatedSongs };
    const updatedSeenCounts = { ...seenCounts };

    roundSongs.forEach((song) => {
      updatedSeenCounts[song] = (updatedSeenCounts[song] || 0) + 1;
    });

    ranking.forEach((song, i) => {
      updated[song] += POSITION_POINTS[i];
      updatedAppearances[song] += 1;
      updatedRankedSongs[song] = true;
    });

    if (phase === "screening") {
      roundSongs.forEach((song) => {
        if (!ranking.includes(song)) {
          updatedSkipCounts[song] += 1;
          if (updatedSkipCounts[song] >= ELIMINATION_SKIPS) {
            updatedEliminatedSongs[song] = true;
          }
        } else {
          updatedSkipCounts[song] = 0;
        }
      });
    }

    setScores(updated);
    setAppearances(updatedAppearances);
    setRankedSongs(updatedRankedSongs);
    setSkipCounts(updatedSkipCounts);
    setEliminatedSongs(updatedEliminatedSongs);
    setSeenCounts(updatedSeenCounts);
    setRanking([]);

    if (phase === "screening") {
      const activePool = songs.filter((song) => !updatedEliminatedSongs[song]);
      const candidateSongs = songs.filter(
        (song) => updatedRankedSongs[song] && !updatedEliminatedSongs[song],
      );

      if (activePool.length <= SCREENING_TARGET_POOL && candidateSongs.length >= 2) {
        setPhase("refine");
        setRoundSongs(shuffle(candidateSongs).slice(0, SONGS_PER_ROUND));
        return;
      }

      if (activePool.length < 2) {
        finish(updated, updatedAppearances, updatedRankedSongs, updatedEliminatedSongs);
        return;
      }

      setRoundSongs(shuffle(activePool).slice(0, SONGS_PER_ROUND));
      return;
    }

    const refinePool = songs.filter(
      (song) => updatedRankedSongs[song] && !updatedEliminatedSongs[song],
    );
    const enoughSeen =
      refinePool.length > 0 &&
      refinePool.every((song) => (updatedSeenCounts[song] || 0) >= REFINE_MIN_SEEN);

    if (enoughSeen || refinePool.length <= 10) {
      finish(updated, updatedAppearances, updatedRankedSongs, updatedEliminatedSongs);
      return;
    }

    setRoundSongs(shuffle(refinePool).slice(0, SONGS_PER_ROUND));
  };

  const toggleRankSong = (song) => {
    setRanking((prev) => {
      if (prev.includes(song)) {
        return prev.filter((s) => s !== song);
      }
      if (prev.length >= SONGS_PER_ROUND) {
        return prev;
      }
      return [...prev, song];
    });
  };

  const finish = async (
    finalScores = scores,
    finalAppearances = appearances,
    finalRankedSongs = rankedSongs,
    finalEliminatedSongs = eliminatedSongs,
  ) => {
    const MIN_APPEARANCES = 2;
    const candidateSongs = songs.filter(
      (song) => finalRankedSongs[song] && !finalEliminatedSongs[song],
    );
    const rankedPool = candidateSongs.length > 0 ? candidateSongs : songs;
    const sorted = rankedPool
      .filter((song) => finalAppearances[song] >= MIN_APPEARANCES)
      .sort(
        (a, b) =>
          finalScores[b] / finalAppearances[b] - finalScores[a] / finalAppearances[a],
      );

    // If too few songs meet the threshold, fill with the highest average from the rest.
    if (sorted.length < 10) {
      const fallback = rankedPool
        .filter((song) => finalAppearances[song] < MIN_APPEARANCES)
        .sort((a, b) => {
          const avgA = finalAppearances[a]
            ? finalScores[a] / finalAppearances[a]
            : -Infinity;
          const avgB = finalAppearances[b]
            ? finalScores[b] / finalAppearances[b]
            : -Infinity;
          return avgB - avgA;
        });
      sorted.push(...fallback);
    }

    const topThirty = sorted.slice(0, 30);
    const topTen = topThirty.slice(0, 10);

    await addDoc(collection(db, "results"), {
      name,
      topTen,
      topThirty,
    });

    loadLeaderboard();
    setDone(true);
  };

  if (!name) {
    return (
      <div style={pageStyle}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: 0.3,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -100,
              left: -100,
              width: 260,
              height: 260,
              borderRadius: "50%",
              background: "#f9a8d4",
              filter: "blur(40px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: "30%",
              left: "40%",
              width: 220,
              height: 220,
              borderRadius: "50%",
              background: "#1fa7a1",
              filter: "blur(44px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              bottom: -120,
              right: -100,
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: "#a78bfa",
              filter: "blur(48px)",
            }}
          />
        </div>
        <div style={cardStyle}>
          <h1 style={titleStyle}>Taylor Swift Top 10 Quiz</h1>
          <p style={{ marginTop: 18, marginBottom: 10, color: "#6b7280" }}>
            Enter your name to start ranking songs.
          </p>
          <input
            placeholder="Your name"
            value={draftName}
            onChange={(e) => setDraftName(e.target.value)}
            style={{
              width: "100%",
              maxWidth: 360,
              boxSizing: "border-box",
              padding: "12px 14px",
              minHeight: 44,
              borderRadius: 10,
              border: "1px solid #9ca3af",
              backgroundColor: "rgba(243, 244, 246, 0.9)",
              fontSize: 16,
              display: "block",
              margin: "0 auto 10px",
              color: "#111827",
            }}
          />
          <button
            onClick={() => setName(draftName.trim())}
            disabled={!draftName.trim()}
            style={{
              width: "100%",
              maxWidth: 360,
              minHeight: 42,
              border: "none",
              borderRadius: 10,
              fontWeight: 700,
              fontSize: 14,
              color: "#ffffff",
              background: draftName.trim()
                ? "linear-gradient(90deg, #8b5cf6 0%, #ec4899 100%)"
                : "#c4b5fd",
              cursor: draftName.trim() ? "pointer" : "not-allowed",
              display: "block",
              margin: "0 auto",
            }}
          >
            Start quiz
          </button>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div style={pageStyle}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: 0.2,
          }}
        >
        </div>
        <div style={cardStyle}>
          <h2 style={{ marginTop: 0, marginBottom: 12, color: "#111827" }}>
            Results
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
              gap: 10,
              marginBottom: 16,
            }}
          >
            <div
              style={{
                borderRadius: 12,
                padding: 12,
                backgroundColor: "#eef2ff",
              }}
            >
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>
                Total Players
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#312e81" }}>
                {validResults.length}
              </div>
            </div>
            <div
              style={{
                borderRadius: 12,
                padding: 12,
                backgroundColor: "#fdf2f8",
              }}
            >
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>
                Songs In Any Ranked List
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#9d174d" }}>
                {uniqueSongsInResults.size}
              </div>
            </div>
            <div
              style={{
                borderRadius: 12,
                padding: 12,
                backgroundColor: "#ecfeff",
              }}
            >
              <div style={{ fontSize: 12, color: "#6b7280", marginBottom: 4 }}>
                Total Ranked Votes
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: "#155e75" }}>
                {totalRankedVotes}
              </div>
            </div>
          </div>

          <div
            style={{
              borderRadius: 12,
              padding: 14,
              backgroundColor: "#f8fafc",
              marginBottom: 16,
            }}
          >
            {mostCommonTopOne ? (
              <div
                style={{
                  marginBottom: 12,
                  padding: 10,
                  borderRadius: 10,
                  backgroundColor: "#eef2ff",
                  color: "#312e81",
                  fontSize: 14,
                }}
              >
                Most common #1 song:{" "}
                <span style={{ fontWeight: 700 }}>{mostCommonTopOne[0]}</span> (
                {mostCommonTopOne[1]} picks)
              </div>
            ) : null}
            <h3 style={{ marginTop: 0, marginBottom: 10, color: "#111827" }}>
              Collective Most Popular Songs
            </h3>
            <ol style={{ margin: 0, paddingLeft: 18 }}>
              {mostPopularSongs.map(([song, count]) => (
                <li key={song} style={{ marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>{song}</span>{" "}
                  <span style={{ color: "#6b7280", fontSize: 13 }}>
                    ({count} ranked-list votes)
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div
            style={{
              borderRadius: 12,
              padding: 14,
              backgroundColor: "#fff7ed",
              marginBottom: 16,
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: 10, color: "#111827" }}>
              Album Popularity (Top 10 Appearances)
            </h3>
            <ol style={{ margin: 0, paddingLeft: 18 }}>
              {mostPopularAlbums.map(([album, count]) => (
                <li key={album} style={{ marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>{album}</span>{" "}
                  <span style={{ color: "#6b7280", fontSize: 13 }}>
                    ({count} placements)
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div
            style={{
              borderRadius: 12,
              padding: 14,
              backgroundColor: "#f5f3ff",
              marginBottom: 16,
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: 10, color: "#111827" }}>
              Consensus Favorites
            </h3>
            <ol style={{ margin: 0, paddingLeft: 18 }}>
              {consensusFavorites.map((entry) => (
                <li key={entry.song} style={{ marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>{entry.song}</span>{" "}
                  <span style={{ color: "#6b7280", fontSize: 13 }}>
                    (avg rank {entry.avgRank.toFixed(1)}, seen in {entry.count} lists)
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div
            style={{
              borderRadius: 12,
              padding: 14,
              backgroundColor: "#ecfdf5",
              marginBottom: 16,
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: 10, color: "#111827" }}>
              Hidden Gems
            </h3>
            <ol style={{ margin: 0, paddingLeft: 18 }}>
              {hiddenGems.map((entry) => (
                <li key={entry.song} style={{ marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>{entry.song}</span>{" "}
                  <span style={{ color: "#6b7280", fontSize: 13 }}>
                    (avg rank {entry.avgRank.toFixed(1)}, only {entry.count} mentions)
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div
            style={{
              borderRadius: 12,
              padding: 14,
              backgroundColor: "#eff6ff",
              marginBottom: 16,
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: 10, color: "#111827" }}>
              Album Spread per User
            </h3>
            <ol style={{ margin: 0, paddingLeft: 18 }}>
              {albumSpreadPerUser.map((entry, idx) => (
                <li key={`${entry.name}-${idx}`} style={{ marginBottom: 6 }}>
                  <span style={{ fontWeight: 600 }}>{entry.name}</span>{" "}
                  <span style={{ color: "#6b7280", fontSize: 13 }}>
                    ({entry.spread} albums represented)
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <h3 style={{ marginTop: 0, marginBottom: 10, color: "#111827" }}>
            Individual Top 10s
          </h3>
          {leaderboard.map((l, i) => (
            <div
              key={i}
              style={{
                marginBottom: 12,
                padding: 14,
                borderRadius: 12,
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
              }}
            >
              <h4 style={{ marginTop: 0, marginBottom: 8, color: "#111827" }}>
                {l.name || "Anonymous Swiftie"}
              </h4>
              <ol style={{ marginBottom: 0 }}>
                {(l.topTen || []).map((s, j) => (
                  <li key={j} style={{ marginBottom: 4 }}>
                    {s}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: 0.22,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -90,
            right: -80,
            width: 260,
            height: 260,
            borderRadius: "50%",
            background: "#f472b6",
            filter: "blur(44px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "34%",
            left: "46%",
            width: 220,
            height: 220,
            borderRadius: "50%",
            background: "#22d3ee",
            filter: "blur(44px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -90,
            left: -80,
            width: 240,
            height: 240,
            borderRadius: "50%",
            background: "#f59e0b",
            filter: "blur(44px)",
          }}
        />
      </div>
      <style>{`
        .song-button {
          transition: transform 140ms ease, box-shadow 180ms ease, background-color 180ms ease, border-color 180ms ease;
        }
        .song-button:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 18px rgba(79, 70, 229, 0.12);
        }
        .song-button:active {
          transform: translateY(0) scale(0.99);
          box-shadow: 0 4px 10px rgba(79, 70, 229, 0.12);
        }
        .submit-button {
          transition: transform 140ms ease, box-shadow 180ms ease, filter 180ms ease;
        }
        .submit-button:not(:disabled):hover {
          transform: translateY(-1px);
          box-shadow: 0 10px 20px rgba(139, 92, 246, 0.28);
          filter: saturate(1.05);
        }
        .submit-button:not(:disabled):active {
          transform: translateY(0) scale(0.99);
          box-shadow: 0 5px 12px rgba(139, 92, 246, 0.2);
        }
      `}</style>
      <div style={cardStyle}>
        <h2 style={{ marginTop: 0, marginBottom: 4, color: "#111827" }}>
          Rank these 6 songs
        </h2>
        <p style={{ marginTop: 0, marginBottom: 8, color: "#6b7280", fontSize: 13 }}>
          Tap only songs you want to rank, in order. Leave others unselected. We recommend ranking at least three songs.
        </p>

        <div
          style={{
            height: 8,
            width: "100%",
            backgroundColor: "#e5e7eb",
            borderRadius: 999,
            overflow: "hidden",
            marginBottom: 8,
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progressPercent}%`,
              background: "linear-gradient(90deg, #8b5cf6 0%, #ec4899 100%)",
            }}
          />
        </div>
        <p style={{ marginTop: 0, marginBottom: 8, fontSize: 13, color: "#6b7280" }}>
          {phase === "screening" ? "Screening" : "Refining"} progress:{" "}
          {Math.round(progressPercent)}% - Selected {ranking.length}/{SONGS_PER_ROUND}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 8,
          }}
        >
          {roundSongs.map((song) => {
            const rank = ranking.indexOf(song);
            const isSelected = rank >= 0;
            return (
              <button
                className="song-button"
                key={song}
                onClick={() => toggleRankSong(song)}
                style={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  gap: 8,
                  minHeight: 44,
                  padding: "8px 10px",
                  borderRadius: 10,
                  border: isSelected
                    ? "2px solid #8b5cf6"
                    : "1px solid #e5e7eb",
                  backgroundColor: isSelected ? "#f5f3ff" : "#ffffff",
                  color: "#111827",
                  cursor: "pointer",
                  textAlign: "left",
                  fontSize: 13,
                  lineHeight: 1.25,
                  touchAction: "manipulation",
                }}
              >
                <span
                  style={{
                    width: 24,
                    minWidth: 24,
                    textAlign: "center",
                    fontWeight: 700,
                    fontSize: 12,
                    color: isSelected ? "#7c3aed" : "#9ca3af",
                  }}
                >
                  {isSelected ? `#${rank + 1}` : "•"}
                </span>
                <span>{song}</span>
              </button>
            );
          })}
        </div>

        <div
          style={{
            position: "sticky",
            bottom: 0,
            paddingTop: 6,
            paddingBottom: 4,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0) 0%, #ffffff 36%)",
          }}
        >
          <button
            className="submit-button"
            onClick={submitRanking}
            style={{
              width: "100%",
              minHeight: 42,
              padding: "8px 12px",
              border: "none",
              borderRadius: 10,
              fontWeight: 700,
              fontSize: 14,
              color: "#ffffff",
              background:
                ranking.length > 0
                  ? "linear-gradient(90deg, #8b5cf6 0%, #ec4899 100%)"
                  : "#94a3b8",
              cursor: "pointer",
              touchAction: "manipulation",
            }}
          >
            {ranking.length > 0 ? "Submit selected songs" : "Skip this round"}
          </button>
        </div>
      </div>
    </div>
  );
}