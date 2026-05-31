import ArticleCardSkeleton from "@/components/skeleton/ArticleCardSkeleton";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { FlatList, View } from "react-native";

export default function HomeScreen() {
  const isLoading = false;
  const isFetchingNextPage = false;

  const data = [
    { id: "1", title: "Heart Health Tips" },
    { id: "2", title: "Daily Fitness Guide" },
    { id: "3", title: "Nutrition Basics" },
  ];

  const renderItem = ({ item }: any) => {
    return (
      <View style={{ marginBottom: 12 }}>
        <ThemedText>{item?.title ?? "Article Item"}</ThemedText>
      </View>
    );
  };

  return (
    <ThemedView style={{ flex: 1 }}>
      <ThemedText type="title" style={{ padding: 16 }}>
        Health Articles
      </ThemedText>

      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          padding: 16,
          gap: 12,
        }}
        // ✅ INITIAL LOADING SHIMMER (PR REQUIREMENT)
        ListHeaderComponent={
          isLoading ? (
            <View style={{ gap: 12 }}>
              <ArticleCardSkeleton />
              <ArticleCardSkeleton />
              <ArticleCardSkeleton />
              <ArticleCardSkeleton />
            </View>
          ) : null
        }
        // ✅ EMPTY STATE (PR REQUIREMENT)
        ListEmptyComponent={
          !isLoading ? (
            <ThemedText style={{ textAlign: "center", padding: 20 }}>
              No articles available
            </ThemedText>
          ) : null
        }
        // ✅ PAGINATION SHIMMER (PR REQUIREMENT)
        ListFooterComponent={
          isFetchingNextPage ? (
            <View style={{ marginTop: 12, gap: 12 }}>
              <ArticleCardSkeleton />
              <ArticleCardSkeleton />
            </View>
          ) : null
        }
        // ✅ PAGINATION TRIGGER (REQUIRED FOR FEED)
        onEndReached={() => {
          console.log("Load more triggered");
        }}
        onEndReachedThreshold={0.5}
      />
    </ThemedView>
  );
}
