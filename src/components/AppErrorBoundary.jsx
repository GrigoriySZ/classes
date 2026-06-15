import React from "react";

class AppErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            hasError: false,
            errorDetail: null
        };
        
        this.handleReset = this.handleReset.bind(this);
    };

    // Фиксирует факт ошибки во время рендеринга дочерних компонентов
    static getDerivedStateFromError(error) {
        return {hasError: true}; 
    };

    // Вызывается после перехвата ошибки
    componentDidCatch(error, errorInfo) {
        this.setState({
            errorDetail: error.toString()
        });
        console.warn('Лог отправлен в систему мониторинга ошибок', errorInfo.componentStack);
    };

    handleReset(){
        this.setState({
            hasError: false,
            errorDetail: null
        });
    };

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ backgroundColor: "#fff0f0" }}>
                    <p>Произошел локальный сбой модуля</p>
                    {this.state.errorDetail && 
                        <pre style={{ color: 'red'}}>
                            {this.state.errorDetail}    
                        </pre>
                        }
                    <button onClick={this.handleReset}>
                        Попробовать снова
                    </button>
                </div>
            );
        };
        
        // Если ошибок нет, то рендерим дочерний компонент
        return this.props.children;
    };
};

export default AppErrorBoundary;