import { Component } from 'react';
import PropTypes from 'prop-types';

export class InformationLayout extends Component {
  render() {
    return (
      <>
        <div className="text-[lime] text-shadow-[1px_1px_2px_rgb(26_26_26)]">
          {this.props.information}
        </div>
      </>
    );
  }
}

InformationLayout.propTypes = {
  information: PropTypes.string,
};
