import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import {
  Check,
  ChevronDown,
  Loader2,
  Search,
  Users,
  X,
} from "lucide-react";

import { useAuth } from "../../store/AuthContext";

import {
  getClubs,
  getMyClubs,
  joinClub,
  leaveClub,
} from "../../services/clubService";

const categories = [
  "All",
  "Technical",
  "Cultural",
  "Sports",
  "Academic",
  "Social",
  "Other",
];

function Clubs() {
  const {
    accessToken,
    refreshSession,
  } = useAuth();

  const [clubs, setClubs] = useState([]);
  const [myClubs, setMyClubs] = useState([]);

  const [activeTab, setActiveTab] =
    useState("all");

  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All");

  const [categoryOpen, setCategoryOpen] =
    useState(false);

  const [loading, setLoading] =
    useState(true);

  const [actionClubId, setActionClubId] =
    useState(null);

  const [error, setError] =
    useState("");

  const categoryRef = useRef(null);

  const loadClubs = useCallback(
    async () => {
      try {
        setLoading(true);
        setError("");

        const [
          allClubs,
          joinedClubs,
        ] = await Promise.all([
          getClubs({
            accessToken,
            refreshSession,
          }),
          getMyClubs({
            accessToken,
            refreshSession,
          }),
        ]);

        setClubs(allClubs);
        setMyClubs(joinedClubs);
      } catch (err) {
        setError(
          err?.message ||
            "Unable to load clubs.",
        );
      } finally {
        setLoading(false);
      }
    },
    [
      accessToken,
      refreshSession,
    ],
  );

  useEffect(() => {
    loadClubs();
  }, [loadClubs]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(
          event.target,
        )
      ) {
        setCategoryOpen(false);
      }
    }

    document.addEventListener(
      "mousedown",
      handleClickOutside,
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
    };
  }, []);

  const myClubIds = useMemo(
    () =>
      new Set(
        myClubs.map(
          (club) => club._id,
        ),
      ),
    [myClubs],
  );

  const filteredClubs = useMemo(() => {
    const source =
      activeTab === "my"
        ? myClubs
        : clubs;

    return source.filter((club) => {
      const searchValue =
        search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        club.name
          ?.toLowerCase()
          .includes(searchValue) ||
        club.description
          ?.toLowerCase()
          .includes(searchValue);

      const matchesCategory =
        category === "All" ||
        club.category === category;

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [
    activeTab,
    clubs,
    myClubs,
    search,
    category,
  ]);

  async function handleJoin(clubId) {
    try {
      setActionClubId(clubId);
      setError("");

      await joinClub(clubId, {
        accessToken,
        refreshSession,
      });

      await loadClubs();
    } catch (err) {
      setError(
        err?.message ||
          "Unable to join the club.",
      );
    } finally {
      setActionClubId(null);
    }
  }

  async function handleLeave(clubId) {
    try {
      setActionClubId(clubId);
      setError("");

      await leaveClub(clubId, {
        accessToken,
        refreshSession,
      });

      await loadClubs();
    } catch (err) {
      setError(
        err?.message ||
          "Unable to leave the club.",
      );
    } finally {
      setActionClubId(null);
    }
  }

  function getCategoryClass(
    clubCategory,
  ) {
    switch (clubCategory) {
      case "Technical":
        return "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400";

      case "Cultural":
        return "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400";

      case "Sports":
        return "bg-green-50 text-green-600 dark:bg-green-950/40 dark:text-green-400";

      case "Academic":
        return "bg-orange-50 text-orange-600 dark:bg-orange-950/40 dark:text-orange-400";

      case "Social":
        return "bg-pink-50 text-pink-600 dark:bg-pink-950/40 dark:text-pink-400";

      default:
        return "bg-zinc-100 text-zinc-600 dark:bg-zinc-900 dark:text-zinc-400";
    }
  }

  return (
    <div className="space-y-6">
      {/* =========================
          HEADER
      ========================== */}
      <div>
        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Campus Community
        </p>

        <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-900 dark:text-white">
          Clubs
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500 dark:text-zinc-400">
          Discover student clubs, connect
          with people who share your
          interests, and become part of
          the campus community.
        </p>
      </div>

      {/* =========================
          CONTROLS
      ========================== */}
      <div className="rounded-3xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* TABS */}
          <div className="flex rounded-2xl bg-zinc-100 p-1 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() =>
                setActiveTab("all")
              }
              className={[
                "rounded-xl px-4 py-2 text-sm font-medium transition",
                activeTab === "all"
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white",
              ].join(" ")}
            >
              All Clubs
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveTab("my")
              }
              className={[
                "rounded-xl px-4 py-2 text-sm font-medium transition",
                activeTab === "my"
                  ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-white"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white",
              ].join(" ")}
            >
              My Clubs

              {myClubs.length > 0 && (
                <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 text-[11px] dark:bg-zinc-700">
                  {myClubs.length}
                </span>
              )}
            </button>
          </div>

          {/* SEARCH + CATEGORY */}
          <div className="flex flex-col gap-3 sm:flex-row">
            {/* SEARCH */}
            <div className="relative">
              <Search
                size={18}
                strokeWidth={1.8}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value,
                  )
                }
                placeholder="Search clubs..."
                className="h-11 w-full rounded-xl border border-zinc-200 bg-zinc-50 pl-10 pr-10 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white sm:w-64 dark:border-zinc-800 dark:bg-zinc-900 dark:text-white dark:focus:border-zinc-600 dark:focus:bg-zinc-900"
              />

              {search && (
                <button
                  type="button"
                  onClick={() =>
                    setSearch("")
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700 dark:hover:text-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* CUSTOM CATEGORY DROPDOWN */}
            <div
              ref={categoryRef}
              className="relative w-full sm:w-44"
            >
              <button
                type="button"
                onClick={() =>
                  setCategoryOpen(
                    (value) => !value,
                  )
                }
                className="flex h-11 w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-4 text-sm font-medium text-zinc-700 outline-none transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700"
              >
                <span>
                  {category}
                </span>

                <ChevronDown
                  size={17}
                  className={[
                    "text-zinc-400 transition-transform duration-200",
                    categoryOpen
                      ? "rotate-180"
                      : "",
                  ].join(" ")}
                />
              </button>

              {categoryOpen && (
                <div className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xl shadow-black/10 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40">
                  {categories.map(
                    (item) => {
                      const isSelected =
                        category ===
                        item;

                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => {
                            setCategory(
                              item,
                            );
                            setCategoryOpen(
                              false,
                            );
                          }}
                          className={[
                            "flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm transition",
                            isSelected
                              ? "bg-zinc-100 font-medium text-zinc-900 dark:bg-zinc-800 dark:text-white"
                              : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-white",
                          ].join(" ")}
                        >
                          <span>
                            {item}
                          </span>

                          {isSelected && (
                            <Check
                              size={16}
                              strokeWidth={
                                2
                              }
                              className="text-zinc-900 dark:text-white"
                            />
                          )}
                        </button>
                      );
                    },
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* =========================
          ERROR
      ========================== */}
      {!loading && error && (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-5 dark:border-red-900/50 dark:bg-red-950/20">
          <div className="flex items-center justify-between gap-4">
            <p className="text-sm font-medium text-red-600 dark:text-red-400">
              {error}
            </p>

            <button
              type="button"
              onClick={loadClubs}
              className="shrink-0 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* =========================
          LOADING
      ========================== */}
      {loading && (
        <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
            <Loader2
              size={20}
              className="animate-spin"
            />
            Loading clubs...
          </div>
        </div>
      )}

      {/* =========================
          EMPTY
      ========================== */}
      {!loading &&
        !error &&
        filteredClubs.length ===
          0 && (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white px-6 text-center dark:border-zinc-700 dark:bg-zinc-950">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 dark:bg-zinc-900">
              <Users
                size={24}
                className="text-zinc-500"
              />
            </div>

            <h2 className="mt-4 text-base font-semibold text-zinc-900 dark:text-white">
              {activeTab === "my"
                ? "You haven't joined any clubs"
                : "No clubs found"}
            </h2>

            <p className="mt-1 max-w-md text-sm text-zinc-500 dark:text-zinc-400">
              {activeTab === "my"
                ? "Explore the available clubs and join the ones that interest you."
                : "Try changing your search or category filter."}
            </p>

            {(search ||
              category !==
                "All") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("All");
                }}
                className="mt-4 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 dark:bg-white dark:text-zinc-900"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}

      {/* =========================
          CLUB GRID
      ========================== */}
      {!loading &&
        !error &&
        filteredClubs.length >
          0 && (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredClubs.map(
              (club) => {
                const isMember =
                  myClubIds.has(
                    club._id,
                  );

                const isProcessing =
                  actionClubId ===
                  club._id;

                return (
                  <div
                    key={club._id}
                    className="group flex flex-col rounded-3xl border border-zinc-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:shadow-black/30"
                  >
                    {/* TOP */}
                    <div className="flex items-start justify-between gap-4">
                      {club.logo ? (
                        <img
                          src={
                            club.logo
                          }
                          alt={
                            club.name
                          }
                          className="h-14 w-14 rounded-2xl object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100 text-lg font-bold text-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                          {club.name
                            ?.charAt(
                              0,
                            )
                            .toUpperCase()}
                        </div>
                      )}

                      <span
                        className={[
                          "rounded-full px-3 py-1.5 text-[11px] font-semibold",
                          getCategoryClass(
                            club.category,
                          ),
                        ].join(" ")}
                      >
                        {
                          club.category
                        }
                      </span>
                    </div>

                    {/* CONTENT */}
                    <div className="mt-5 flex-1">
                      <h2 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
                        {club.name}
                      </h2>

                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                        {club.description ||
                          "No description available for this club."}
                      </p>
                    </div>

                    {/* MEMBERS */}
                    <div className="mt-5 flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                      <Users
                        size={16}
                        strokeWidth={1.8}
                      />

                      <span>
                        {club.members
                          ?.length ||
                          0}{" "}
                        {club.members
                          ?.length ===
                        1
                          ? "member"
                          : "members"}
                      </span>
                    </div>

                    {/* ACTION */}
                    <div className="mt-5 border-t border-zinc-100 pt-4 dark:border-zinc-800">
                      {isMember ? (
                        <button
                          type="button"
                          disabled={
                            isProcessing
                          }
                          onClick={() =>
                            handleLeave(
                              club._id,
                            )
                          }
                          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white text-sm font-medium text-zinc-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-red-900/50 dark:hover:bg-red-950/20 dark:hover:text-red-400"
                        >
                          {isProcessing ? (
                            <Loader2
                              size={17}
                              className="animate-spin"
                            />
                          ) : (
                            <Check
                              size={17}
                              strokeWidth={
                                2
                              }
                            />
                          )}

                          {isProcessing
                            ? "Leaving..."
                            : "Joined"}
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={
                            isProcessing
                          }
                          onClick={() =>
                            handleJoin(
                              club._id,
                            )
                          }
                          className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-zinc-900 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200"
                        >
                          {isProcessing && (
                            <Loader2
                              size={17}
                              className="animate-spin"
                            />
                          )}

                          {isProcessing
                            ? "Joining..."
                            : "Join Club"}
                        </button>
                      )}
                    </div>
                  </div>
                );
              },
            )}
          </div>
        )}
    </div>
  );
}

export default Clubs;