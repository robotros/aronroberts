'use client';

import React, {Component} from 'react';
import Link from 'next/link';
import NavLink from './NavLink';
import PropTypes from 'prop-types';

/**
 * Portfolio header.
 * @author [Aron Roberts](https://github.com/robotros)
 */
class Head extends Component {
  /**
   * @return {Component} html
   */
  render() {
    return (
      <header className='profile-bar'>
        <Link href='/' className='profile-brand'>Aron Roberts</Link>
        <nav aria-label='Professional'>
          <ul className='profile-nav'>
            {this.props.Nav.map((L) =>
              <NavLink
                key={L.path}
                L={L}
              />)}
          </ul>
        </nav>
      </header>
    );
  }
}

Head.propTypes = {
  Nav: PropTypes.array.isRequired,
};

export default Head;
