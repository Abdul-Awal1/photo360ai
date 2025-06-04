"use client";
import { useEffect } from "react";
import axios from "axios";

const Test = () => {
  // useEffect(() => {
  //   const fetchPages = async () => {
  //     const userToken = localStorage.getItem("fb_user_token");
  //     if (!userToken) return;

  //     try {
  //       const pagesRes = await axios.get(
  //         `https://graph.facebook.com/v18.0/me/accounts?access_token=${userToken}`
  //       );

  //       const page = pagesRes.data.data[0];
  //       console.log("Page:", page);

  //       const response = await axios.post(
  //         `https://graph.facebook.com/v18.0/${page.id}/subscribed_apps`,
  //         {
  //           subscribed_fields: ["feed"], // you can add 'messages', 'mention' if needed
  //         },
  //         {
  //           headers: {
  //             Authorization: `Bearer ${page.access_token}`,
  //           },
  //         }
  //       );

  //       console.log("✅ Page subscribed successfully:", response.data);

  //       const postsRes = await axios.get(
  //         `https://graph.facebook.com/v18.0/${page.id}/posts?access_token=${page.access_token}`
  //       );

  //       const postsResComment = await axios.get(
  //         `https://graph.facebook.com/${postsRes.data.data[0].id}/comments?fields=from,message&access_token=${page.access_token}`
  //       );

  //       console.log("Page posts:", postsRes.data.data);
  //       console.log("postsResComment:", postsResComment);
  //     } catch (err) {
  //       console.error("Facebook API error", err);
  //     }
  //   };

  //   fetchPages();
  // }, []);

  return <p>Fetching Page Info...</p>;
};

export default Test;
