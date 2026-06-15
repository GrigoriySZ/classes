import React from "react";

class BrokenWidget extends React.Component {
    constructor(props) {
        super(props),
        this.state = {
            triggerCrash: false
        };
    }

    render() {
        if (this.state.triggerCrash) {
            throw new Error('Критический сбой (виджет)');
        }
        return (
            <div>
                <h4>Вспомогательный виджет</h4>
                <button onClick={() => this.setState({
                    triggerCrash: true
                })}>
                    Сломать виджет
                </button>
            </div>
        );
    };
};

export default BrokenWidget;