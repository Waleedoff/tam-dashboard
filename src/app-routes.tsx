import React from "react";
import { Suspense } from "react";
import {  Route, Routes } from "react-router-dom";

import { appRoutesObj } from "./app.paths";
import UserStoryTaskBoard from "./components/admin/userStory/UserStoryTaskBoard";
import ProjectsContainer from "./containers/admin/project/ProjectContainer";
import ProjectSprintsContainer from "./containers/admin/project/SprintContainer";
import UserStoriesContainer from "./containers/admin/user_story/userStoryContainer";
import LoginPage from "./pages/admin/auth/login-page";
import ProjectPage from "./pages/admin/project/project-page";

const ExamplePage = React.lazy(() => import("./pages/user/example-page"));
const NotFoundPage = React.lazy(() => import("./pages/404"));
const AnnouncmentPage = React.lazy(() => import ('./pages/admin/announcment/announcment-page'))

const withSuspense = (WrappedComponent: JSX.Element) => {
  return (
    <Suspense
      fallback={<div className="text-primary-200 pt-10">Loading...</div>}
    >
      {WrappedComponent}
    </Suspense>
  );
};

export function AppRouting() {
  return (
    <Suspense
      fallback={<div className="text-primary-200 pt-10">Loading...</div>}
    >
        <Routes>
          

          <Route
            key="examplePage"
            path={appRoutesObj.getExamplePagePath()}
            element={withSuspense(<ExamplePage />)}
          />

          <Route
            key="notDefined"
            path="*"
            element={withSuspense(<NotFoundPage />)}
          />


        <Route
          key="loginPage"
          path={appRoutesObj.getLoginPath()}
          element={withSuspense(<LoginPage />)}
        />

        <Route
          key="projectPage"
          path={appRoutesObj.getProjectPath()}
          element={withSuspense(<ProjectPage />)}
        />

<Route
          key="announcmentPage"
          path={appRoutesObj.getAnnouncmentPath()}
          element={withSuspense(<AnnouncmentPage />)}
        />
        

        
        <Route path="/projects" element={<ProjectsContainer />} />
      <Route path="/projects/:roomId" element={<ProjectSprintsContainer />} />
      
      <Route
  path="/projects/:roomId/sprints/:sprintId/user-stories"
  element={<UserStoriesContainer />}
/>
<Route
  path="/projects/:roomId/sprints/:sprintId/user-stories/:userStoryId/tasks"
  element={<UserStoryTaskBoard />}
/>

        </Routes>

    </Suspense>
  );
}
