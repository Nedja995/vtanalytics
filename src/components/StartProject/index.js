import React from 'react';
import { Redirect } from 'react-router-dom';
import GuestLayout from '../guest-layout';
import { startScrapping } from '../../libs/data/scrapper';

export default class StartProject extends React.Component {
  onLoginRedirectUrl = '/dashboards';

  constructor(props) {
    super(props);
    this.state = {
      error: '',
      errorMsg: '',
      redirect: false,
    };
  }

  componentDidMount() {

  }

  // eslint-disable-next-line class-methods-use-this
  async handleSubmit(e) {
    console.log(e);
    if (e && e.preventDefault) e.preventDefault();
    const loginData = new FormData(e.target);
    const name = loginData.get('name');
    const query = loginData.get('query');
    const since = loginData.get('since');
    const until = loginData.get('until');
    const esindex = `tweets_${name}`;
    // console.log(query);
    await startScrapping(name, query, since, until, process.env.ELASTICSEARCH_URL, esindex);
  }

  // "search": "#1od5miliona",
  // "since": "2019-3-1",
  // "until": "2019-4-14",
  // "elasticsearch": "localhost:9200",
  // "index_tweets": "tweets_1od52"
  render() {
    const {
      error,
      errorMsg,
      redirect,
    } = this.state;
    if (redirect) {
      return <Redirect to={this.onLoginRedirectUrl} />;
    }
    return (
      <GuestLayout>
        <div className="columns is-centered p-t-xl p-r-md p-l-md">
          <div className="column is-half">
            <div className="box">
              <h1 className="title">Start new project</h1>
              <form onSubmit={e => this.handleSubmit(e)}>
                <div className="field">
                  <label className="label" htmlFor="name">
                    Project name
                    <div className="control">
                      <input
                        defaultValue="projname"
                        id="name"
                        name="name"
                        className={`input ${error === 'name' ? 'is-danger' : ''}`}
                        type="text"
                        placeholder="Enter project name"
                      />
                    </div>
                  </label>
                </div>
                <div className="field">
                  <label className="label" htmlFor="query">
                    Query ( #hastag or from:userName )
                    <div className="control">
                      <input
                        defaultValue="demo"
                        id="query"
                        name="query"
                        className={`input ${error === 'query' ? 'is-danger' : ''}`}
                        type="text"
                        placeholder="Query input"
                      />
                    </div>
                  </label>
                </div>
                <div className="field">
                  <label className="label" htmlFor="since">
                    Since
                    <div className="control">
                      <input
                        defaultValue="2019-3-1"
                        id="since"
                        name="since"
                        className={`input ${error === 'since' ? 'is-danger' : ''}`}
                        type="text"
                        placeholder="Type since date"
                      />
                    </div>
                  </label>
                </div>
                <div className="field">
                  <label className="label" htmlFor="until">
                    Until
                    <div className="control">
                      <input
                        defaultValue="2019-3-5"
                        id="until"
                        name="until"
                        className={`input ${error === 'until' ? 'is-danger' : ''}`}
                        type="text"
                        placeholder="Type until date"
                      />
                    </div>
                  </label>
                </div>
                <div className="field is-grouped">
                  <div className="control">
                    <button type="submit" className="button is-link">Start</button>
                  </div>
                </div>
                {
                  error !== '' && (
                    <p className="help is-danger">
                      {errorMsg}
                    </p>
                  )
                }
              </form>
            </div>
          </div>
        </div>
      </GuestLayout>
    );
  }
}
