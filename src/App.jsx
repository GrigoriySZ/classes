import React from 'react';
import ServerMonitor from './components/ServerMonitor';
import AppErrorBoundary from './components/AppErrorBoundary';
import BrokenWidget from './components/BrokenWidget';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      activeServerId: 101
    };
  };

  render() {
    return (
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1>Панель управления</h1>

        {/* Кнопки переклбчения пропсов */}
        <div style={{ marginBottom: '20px' }}>
          <button onClick={() => this.setState({activeServerId: 101})}>Сервер 101</button>
          <button onClick={() => this.setState({activeServerId: 202})}>Сервер 202</button>
          <button onClick={() => this.setState({activeServerId: 303})}>Сервер 303</button>
        </div>
        <AppErrorBoundary>
          <ServerMonitor serverId={this.state.activeServerId} />
        </AppErrorBoundary>
        <AppErrorBoundary>
          <BrokenWidget />
        </AppErrorBoundary>
      </div>
    );
  };
};

export default App;
