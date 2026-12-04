'use client';

import React, {Component} from 'react';
import {essays} from '../content/essays';

/**
* React Component to Render Aron Roberts Bio
* @author [Aron Roberts](https://github.com/robotros)
*/
class Bio extends Component {
  /**
  * Render Component into html
  * @return {Component} html
  */
  render() {
    return (
      <div className='container'>
        <h1>A Life Worth Living</h1>
        {essays.map((essay) => (
          <section key={essay.slug}>
            <h2>{essay.title}</h2>
            {essay.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    );
  }
}

export default Bio;
