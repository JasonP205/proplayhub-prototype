export default function formatTime(time: any): string {
    // Chuyển đổi sang múi giờ Việt Nam (UTC+7)
    const vnTimezone = "Asia/Ho_Chi_Minh";
    const now = new Date(new Date().toLocaleString("en-US", { timeZone: vnTimezone }));
    const vnTime = new Date(time.toLocaleString("en-US", { timeZone: vnTimezone }));
    const diff = now.getTime() - vnTime.getTime();
    
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const weeks = Math.floor(days / 7);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (seconds < 60) {
        return "Vừa xong";
    } else if (minutes < 60) {
        return `${minutes} phút trước`;
    } else if (hours < 24) {
        return `${hours} giờ trước`;
    } else if (days === 1) {
        return "Hôm qua";
    } else if (days < 7) {
        return `${days} ngày trước`;
    } else if (weeks < 4) {
        return `${weeks} tuần trước`;
    } else if (months < 12) {
        return `${months} tháng trước`;
    } else if (years === 1) {
        return "1 năm trước";
    } else if (years > 1) {
        return `${years} năm trước`;
    } else {
        // Fallback: hiển thị ngày tháng năm
        return time.toLocaleDateString("vi-VN", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    }
}