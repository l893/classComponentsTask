import { Component } from 'react';
import PropTypes from 'prop-types';
import { Field, Information } from './components';

export class GameLayout extends Component {
  render() {
    return (
      <>
        <div className="flex flex-col items-center w-[300px] my-[50px] mx-auto">
          <Information />
          <Field />
          <button
            className="py-2.5 px-5 hover:border hover:border-solid hover:border-[lime]"
            onClick={this.props.handleRestart}
          >
            Начать заново
          </button>
        </div>
      </>
    );
  }
}

GameLayout.propTypes = {
  handleRestart: PropTypes.func,
};
