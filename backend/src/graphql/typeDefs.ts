import { gql } from "graphql-tag"; // Marks the string literal as GraphQL SDL

// GraphQL schema: types, queries, mutations, inputs, enums.
// Kept in one place to align frontend fragments and backend contracts.
const typeDefs = gql`

    # Sort fields for movies
    enum MovieSortField {
        TITLE
        YEAR 
        RATING_AVG
    }

    enum SortOrder {
        ASC
        DESC
    }

    # Movie returned by the API
    type Movie {
        _id: ID!
        title: String!
        year: Int!
        ratingAvg: Float!
        imgCover: String
        genres: [String!]
        description: String
        userRating: Float
    }

    # Wrapper with metadata + items for paginated movie lists
    type MovieResult {
        totalCount: Int!
        movies: [Movie!]!
    }

    type User {
        _id: ID!
        username: String!
        email: String!
        createdAt: String!
        updatedAt: String!
    }

    type AuthPayload {
        token: String!
        user: User!
    }

    # Movie input for creates/updates
    input MovieInput {
        title: String!
        year: Int!
        imgCover: String
        ratingAvg: Float
        genres: [String!]!
        description: String
     }

    input RegisterInput {
        username: String!
        email: String!
        password: String!
    }

    # Reads
    type Query {
        getMovies(
            limit: Int = 20,
            skip: Int = 0,
            sortBy: MovieSortField = TITLE,
            sortOrder: SortOrder = ASC,
            title: String,
            yearFrom: Int,
            yearTo: Int,
            genres: [String!],
            minRating: Float,
            userId: String
        ) : MovieResult!

        getMovie(id: ID!, userId: String): Movie!

        getMovieGenres: [String!]!

        searchMovies(
            searchString: String!
            limit: Int = 20
            skip: Int = 0
            sortBy: MovieSortField
            sortOrder: SortOrder
        ): [Movie!]!

        me: User
    }

    # Writes
    type Mutation {
        createMovie(movieInput: MovieInput!): Movie!
        updateMovie(id: ID!, movieInput: MovieInput!): Movie!
        deleteMovie(id: ID!): Boolean!
        rateMovie(userId: String, movieId: ID!, rating: Float!): Movie!
        registerUser(input: RegisterInput!): AuthPayload!
        login(usernameOrEmail: String!, password: String!): AuthPayload!
    }
`;

export default typeDefs;
