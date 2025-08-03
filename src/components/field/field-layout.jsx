import { Component } from 'react';
import PropTypes from 'prop-types';
import { PLAYER, PLAYER_SIGN } from '../../constants';

export class FieldLayout extends Component {
  render() {
    const { field, handleCellClick } = this.props;

    return (
      <>
        <div className="flex flex-wrap w-[300px] my-[20px] mx-0">
          {field.map((cellPlayer, index) => (
            <button
              key={index}
              className="w-[100px] h-[100px] text-[50px] border border-solid border-black"
              onClick={() => handleCellClick(index)}
            >
              {PLAYER_SIGN[cellPlayer]}
            </button>
          ))}
        </div>
      </>
    );
  }
}

FieldLayout.propTypes = {
  field: PropTypes.arrayOf(PropTypes.oneOf(Object.values(PLAYER))),
  handleCellClick: PropTypes.func,
};
