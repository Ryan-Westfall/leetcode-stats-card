import React from 'react';
import { createRoot } from 'react-dom/client';
import { LeetcodeCard } from '../src/index.js';

const username = new URLSearchParams(location.search).get('username') || new URLSearchParams(location.search).get('handle') || 'Ryan-Westfall';

function Demo() {
  return (
    <>
      <div className="demo-col">
        <h4>Default</h4>
        <LeetcodeCard username={username} />
      </div>
      <div className="demo-col">
        <h4>Custom title + no rank</h4>
        <LeetcodeCard username={username} title="LeetCode Stats" showRank={false} />
      </div>
    </>
  );
}

createRoot(document.getElementById('root')).render(<Demo />);
