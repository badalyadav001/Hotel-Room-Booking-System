/**
 * @name Hotel Room Booking System
 * @author Mr. Badal Yadav
 * @description Hotel Room Booking and Management System Software ~ Developed By Mr. Badal Yadav
 * @copyright ©2025 - Mr. Badal Yadav. All rights reserved.
 * @version v0.0.1
 */

import { Empty, Result, Skeleton } from "antd";
import axios from "axios";
import Link from "next/link";
import React from "react";
import Banner from "../components/home/Banner";
import FeaturedRooms from "../components/home/FeaturedRooms";
import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import MainLayout from "../components/layout";

function Home(props) {
  return (
    <MainLayout title="Beach Resort ― Home">
      <Hero>
        <Banner
          title="luxurious rooms"
          subtitle="deluxe rooms starting at $299"
        >
          <Link href="/rooms" className="btn-primary">
            our rooms
          </Link>
        </Banner>
      </Hero>
      <Services />

      {/* featured rooms */}
      <Skeleton
        loading={!props?.featuredRooms && !props?.error}
        paragraph={{ rows: 5 }}
        active
      >
        {props?.featuredRooms?.data?.rows?.length === 0 ? (
          <Empty
            className="mt-10"
            description={<span>Sorry! Any data was not found.</span>}
          />
        ) : props?.error ? (
          <Result
            title="Failed to fetch"
            subTitle={
              props?.error ||
              "Sorry! Something went wrong. App server error"
            }
            status="error"
          />
        ) : (
          <FeaturedRooms featuredRoom={props?.featuredRooms?.data?.rows} />
        )}
      </Skeleton>
    </MainLayout>
  );
}

export async function getServerSideProps() {
  try {
    const apiUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/featured-rooms-list`;
    console.log("🔍 API CALLING =>", apiUrl);

    const response = await axios.get(apiUrl);

    const featuredRooms = response?.data?.result || null;

    return {
      props: {
        featuredRooms,
        error: null,
      },
    };
  } catch (err) {
    console.error("❌ API FETCH ERROR:", err?.message);
    return {
      props: {
        featuredRooms: null,
        error:
          err?.response?.data?.message ||
          err?.message ||
          "Unknown error occurred",
      },
    };
  }
}

export default Home;
