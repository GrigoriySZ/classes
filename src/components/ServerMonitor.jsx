import React from "react";

// Любой компонент, который мы создаем, наследует React.Components

class ServerMonitor extends React.Component {
    constructor(props) {
        super(props);  // ОБЯЗАТЕЛЬНО НАСЛЕДУЕТ ПРОПСЫ ОТ РОДИТЕЛЯ
        this.state = {
            serverStatus: 'Unknown',
            uptime: 0,  // Время работы сервера в минутах
            isLoading: true
        };
    };

    componentDidMount() {
        // Иммитируем запрос к API и получаем статус
        fetch(`https://api.mock-service.com/servers/${this.props.serverId}`)
        .then(response => response.json())
        .then(data => {
            // Обновляем состояние полученными данными
            this.setState({serverStatus: data.status, isLoading: false});
        })
        .catch(err => {
            console.error('Ошибка при первичном запросе', err);
            this.setState({serverStatus: 'Error', isLoading: false});
        });
        // Запускаем таймер
        this.tickTimer = setInterval(() => {
            this.setState(prevState => ({
                uptime: prevState.uptime + 1
            }))
        }, 1000);
        // Привязка к методу .bind
        // Явно привязываем контекст this к методу, чтобы не потерять при клике
        this.handleForceRefresh = this.handleForceRefresh.bind(this);

    };

    // Метод обработчик ручного обновления статуса
    handleForceRefresh() {
        this.setState({isLoading: true});
        // По клику пользователя делаем повторный запрос
        fetch(`https://api.mock-service.com/servers/${this.props.serverId}`)
        .then(response => response.json())
        .then(data => {
            // Обновляем состояние полученными данными
            this.setState({serverStatus: data.status, isLoading: false});
        });
    };

    // РАЗМОНИРОВАНИЕ
    componentWillUnmount() {
        // Очищаем интервал
        clearInterval(this.tickTimer);
        console.log(`Мониторинг сервера ${this.props.serverId} был остановлен`);
    };

    // МЕТОДЫ ФАЗЫ ОБНОВЛЕНИЯ - 
    shouldComponentUpdate(nextProps, nextState) {
        return (
            nextProps.serverId !== this.props.serverId ||
            nextState.uptime !== this.state.uptime ||
            nextState.serverStatus !== this.state.serverStatus ||
            nextState.isLoading !== this.state.isLoading
        );
    };

    componentDidUpdate(prevProps, prevState) {
        // КРИТИЧЕСКИ ВАЖНО!!! проверяем, действительно ли изменился id сервера 
        // во входящих пропсах
        if (this.props.serverId !== prevProps.serverId) {
            // Если изменился - сбрасываем под новый сервер и делаем повторный fetch
            this.setState({isLoading: true, uptime: 0}, () => {
                fetch(`https://api.mock-service.com/servers/${this.props.serverId}`)
                .then(response => response.json())
                .then(data => {
                // Обновляем состояние полученными данными
                this.setState({serverStatus: data.status, isLoading: false});
            })
        })};
    };

    // Метол render() обязателен
    render() {
        // Распаковаля для удобства обращения к состояниям
        const {serverStatus, uptime, isLoading} = this.state;
        if (isLoading) {
            return (
                <div className="loader">
                    Загрузка метрик сервера...
                </div>
            );
        };

        return (
            <div style={{border: '1px solid #ccc', padding: '15px', margin: '10px'}}>
                <h3>Мониторинг сервера: ID {this.props.serverId}</h3>
                <p>Статус: <b>{serverStatus}</b></p>
                <p>Время работы: {uptime} сек.</p>
                {/* кнопка ручного обновления */}
                <button onClick={this.handleForceRefresh}>
                    Обновить статус
                </button>
            </div>
        );
    };
};

export default ServerMonitor;