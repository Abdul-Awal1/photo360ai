"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
//import { useRouter } from "next/router";

import { useParams, useRouter } from "next/navigation";

// const UserDashboard: React.FC = () => {
//   return <>dfdghhjn</>;
// };

// export default UserDashboard;

const UserDashboard: React.FC = () => {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  useEffect(() => {
    const exchangeCodeForToken = async () => {
      // console.log("dfhsfigr", params);
      const { code } = router.query;

      if (code) {
        const res = await axios.get(
          `/api/facebook/exchange-token?code=${code}`
        );
        const { access_token } = res.data;

        localStorage.setItem("fb_user_token", access_token);
        router.push("/facebook-pages");
      }
    };

    exchangeCodeForToken();
  }, [router.query]);

  return <p>Authorizing with Facebook...</p>;
};

export default UserDashboard;
