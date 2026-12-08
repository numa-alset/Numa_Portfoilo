import React, {useState, useEffect, useContext, Suspense, lazy} from "react";
import "./Project.scss";
import Button from "../../components/button/Button";
import {openSource, socialMediaLinks} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";
import {usePortfolio} from "../../contexts/LanguageContext";
import Loading from "../../containers/loading/Loading";
import {fetchGitHubRepos} from "../../utils";
export default function Projects() {
  const GithubRepoCard = lazy(() =>
    import("../../components/githubRepoCard/GithubRepoCard")
  );
  const renderLoader = () => <Loading />;
  const [repo, setrepo] = useState([]);
  // todo: remove useContex because is not supported
  const {isDark} = useContext(StyleContext);
  const {ui} = usePortfolio();

  useEffect(() => {
    fetchGitHubRepos(openSource.githubUsername)
      .then(setrepo)
      .catch(error => {
        console.error(`Unable to load GitHub repositories: ${error.message}`);
      });
  }, []);
  if (openSource.display) {
    return (
      <Suspense fallback={renderLoader()}>
        <div className="main" id="opensource">
          <h1 className="project-title">{ui.headings.openSource}</h1>
          <div className="repo-cards-div-main">
            {repo.map((v, i) => {
              return (
                <GithubRepoCard repo={v} key={v.node.id} isDark={isDark} />
              );
            })}
          </div>
          <Button
            text={ui.buttons.moreProjects}
            className="project-button"
            href={socialMediaLinks.github}
            newTab={true}
          />
        </div>
      </Suspense>
    );
  }
  return null;
}
