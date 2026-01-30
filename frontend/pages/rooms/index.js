/**
 * @name Hotel Room Booking System
 * @author Mr. Badal Yadav
 * @description Hotel Room Booking and Management System Software ~ Developed By Mr. Badal Yadav
 * @copyright ©2025 ― Mr. Badal Yadav. All rights reserved.
 * @version v0.0.1
 *
 */

import React from "react";
import axios from "axios";
import getConfig from "next/config";
import { Empty, Result, Skeleton } from "antd";
import MainLayout from "../../components/layout";
import RoomsList from "../../components/rooms/RoomsList";

const { publicRuntimeConfig } = getConfig();

function RoomsPage({ rooms, error }) {
  return (
    <MainLayout title="Beach Resort ― Rooms">
      <Skeleton loading={!rooms && !error} paragraph={{ rows: 5 }} active>
        {error ? (
          <Result
            status="error"
            title="Failed to fetch rooms"
            subTitle={error || "Something went wrong fetching rooms data."}
          />
        ) : rooms?.data?.rows?.length === 0 ? (
          <Empty description="No rooms found." />
        ) : (
          <RoomsList rooms={rooms?.data?.rows} />
        )}
      </Skeleton>
    </MainLayout>
  );
}

export async function getServerSideProps() {
  try {
    const response = await axios.get(`${publicRuntimeConfig.API_BASE_URL}/all-rooms-list`);

    const rooms = response?.data?.result || null;

    return {
      props: {
        rooms,
        error: null,
      },
    };
  } catch (err) {
    let safeError =
      err?.response?.data?.message ||
      err?.message ||
      "Failed to load rooms.";
    if (safeError === undefined) safeError = null;

    return {
      props: {
        rooms: null,
        error: safeError,
      },
    };
  }
}

export default RoomsPage; // ✅ Must exist
