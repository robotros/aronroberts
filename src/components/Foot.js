'use client';

import React, {Component} from 'react';
import PropTypes from 'prop-types';

/**
 * Portfolio footer.
 * @author [Aron Roberts](https://github.com/robotros)
 */
class Foot extends Component {
  /**
   * @return {Component} html
   */
  render() {
    return (
      <footer className='profile-foot'>
        <p>Aron Roberts · IT Applications Leader</p>
        <p>
          {this.props.social.map((item) => (
            <a key={item.url} href={item.url} rel='noopener noreferrer'>{item.label}</a>
          ))}
        </p>
      </footer>
    );
  }
}

Foot.propTypes = {
  social: PropTypes.array.isRequired,
};

export default Foot;
