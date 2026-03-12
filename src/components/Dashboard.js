import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { FETCH_INITIAL_USERS, FETCH_MORE_USERS, SEARCH_USERS } from "../redux/actions";
import {
  PageWrapper, Header, Title, Subtitle, StatusBadge,
  ButtonRow, Button, Spinner, SearchBox,
  CardGrid, UserCard, Avatar, CardInfo, CardName, CardEmail, CardCompany,
  SkeletonCard, SkeletonCircle, SkeletonLines, SkeletonLine,
  ErrorBox, EmptyState, PageLabel, SlowNetworkBanner,
} from "../styles/Dashboard.styles";

const AVATAR_COLORS = ["#4f46e5", "#0891b2", "#059669", "#d97706", "#dc2626", "#7c3aed"];

function getInitials(name) {
  return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
}

function SkeletonList() {
  return (
    <>
      {[...Array(5)].map((_, i) => (
        <SkeletonCard key={i}>
          <SkeletonCircle />
          <SkeletonLines>
            <SkeletonLine $w="40%" $h="15px" />
            <SkeletonLine $w="60%" />
            <SkeletonLine $w="30%" $h="11px" />
          </SkeletonLines>
        </SkeletonCard>
      ))}
    </>
  );
}

function UserCardItem({ user, index }) {
  const color = AVATAR_COLORS[index % AVATAR_COLORS.length];
  return (
    <UserCard $index={index}>
      <Avatar $color={color}>{getInitials(user.name)}</Avatar>
      <CardInfo>
        <CardName>{user.name}</CardName>
        <CardEmail>{user.email}</CardEmail>
        <CardCompany>{user.company?.name}</CardCompany>
      </CardInfo>
    </UserCard>
  );
}

export default function Dashboard() {
  const dispatch = useDispatch();
  const {
    visibleUsers, prefetched, loading, error,
    hasMore, slowNetwork, filteredUsers, searchQuery,
  } = useSelector((state) => state.users);

  useEffect(() => {
    console.log("[Dashboard] Mounted. Dispatching FETCH_INITIAL_USERS.");
    dispatch({ type: FETCH_INITIAL_USERS });
  }, [dispatch]);

  const handleLoadMore = () => {
    console.log("[Dashboard] Load More clicked.");
    dispatch({ type: FETCH_MORE_USERS });
  };

  const handleRefresh = () => {
    console.log("[Dashboard] Refresh clicked.");
    dispatch({ type: FETCH_INITIAL_USERS });
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    console.log("[Dashboard] Search input changed:", query);
    dispatch({ type: SEARCH_USERS, payload: query });
  };

  const isPrefetchReady = prefetched.length > 0;
  const allLoaded       = !hasMore && visibleUsers.length > 0;
  const isSearching     = searchQuery.length > 0;
  const displayUsers    = isSearching ? filteredUsers : visibleUsers;

  return (
    <PageWrapper>
      <Header>
        <Title>User Directory</Title>
        <Subtitle>
          Redux Saga prefetches the next batch silently — Load More is instant.
        </Subtitle>

        {visibleUsers.length > 0 && !allLoaded && !isSearching && (
          <StatusBadge $ready={isPrefetchReady}>
            <span />
            {isPrefetchReady
              ? `Next ${prefetched.length} users ready — Load More is instant`
              : "Prefetching next batch in background..."}
          </StatusBadge>
        )}

        {allLoaded && !isSearching && (
          <StatusBadge $ready={true}>
            <span />
            All {visibleUsers.length} users loaded
          </StatusBadge>
        )}

        {isSearching && (
          <StatusBadge $ready={filteredUsers.length > 0}>
            <span />
            {filteredUsers.length > 0
              ? `${filteredUsers.length} results for "${searchQuery}"`
              : `No results for "${searchQuery}"`}
          </StatusBadge>
        )}
      </Header>

      {slowNetwork && (
        <SlowNetworkBanner>
          Slow network detected — still loading, please wait...
        </SlowNetworkBanner>
      )}

      {visibleUsers.length > 0 && (
        <SearchBox
          type="text"
          placeholder="Search by name, email or company..."
          onChange={handleSearch}
        />
      )}

      <ButtonRow>
        <Button onClick={handleRefresh} disabled={loading} $variant="outline">
          Refresh
        </Button>

        {visibleUsers.length > 0 && !allLoaded && !isSearching && (
          <Button onClick={handleLoadMore} disabled={!isPrefetchReady}>
            {!isPrefetchReady
              ? <><Spinner />Prefetching...</>
              : `Load More (${prefetched.length} ready)`}
          </Button>
        )}
      </ButtonRow>

      {visibleUsers.length > 0 && (
        <PageLabel>
          {isSearching
            ? `Showing ${filteredUsers.length} of ${visibleUsers.length} users`
            : `Showing ${visibleUsers.length} users`}
        </PageLabel>
      )}

      {error && <ErrorBox>Something went wrong: {error}</ErrorBox>}

      <CardGrid>
        {loading && <SkeletonList />}

        {!loading && displayUsers.length === 0 && !error && (
          <EmptyState>
            {isSearching ? "No users match your search." : "No users yet. Click Refresh to load."}
          </EmptyState>
        )}

        {!loading && displayUsers.map((user, index) => (
          <UserCardItem key={user.id} user={user} index={index} />
        ))}
      </CardGrid>
    </PageWrapper>
  );
}