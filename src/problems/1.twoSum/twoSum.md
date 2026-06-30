# [1. Two Sum](https://leetcode.com/problems/two-sum/)

**Difficulty:** Easy | **Topics:** Array, Hash Table

---

## Описание (Русский)

Дан массив целых чисел `nums` и целое число `target`. Верните _индексы двух чисел, сумма которых равна `target`_.

Вы можете предположить, что каждый входной набор данных имеет **ровно одно решение**, и вы не можете использовать один и тот же элемент дважды.

Вы можете вернуть ответ в любом порядке.

### Примеры

**Пример 1:**

```text
Ввод: nums = [2,7,11,15], target = 9
Вывод: [0,1]
Объяснение: Так как nums[0] + nums[1] == 9, мы возвращаем [0, 1].
```

**Пример 2:**

```text
Ввод: nums = [3,2,4], target = 6
Вывод: [1,2]
```

**Пример 3:**

```text
Ввод: nums = [3,3], target = 6
Вывод: [0,1]
```

### Ограничения

- `2 <= nums.length <= 10⁴`
- `-10⁹ <= nums[i] <= 10⁹`
- `-10⁹ <= target <= 10⁹`
- Существует ровно одно верное решение.

### Дополнительно

Можете ли вы придумать алгоритм с временной сложностью меньше `O(n²)`?

---

## Description (English)

Given an array of integers `nums` and an integer `target`, return _indices of the two numbers such that they add up to `target`_.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.

### Examples

**Example 1:**

```text
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].
```

**Example 2:**

```text
Input: nums = [3,2,4], target = 6
Output: [1,2]
```

**Example 3:**

```text
Input: nums = [3,3], target = 6
Output: [0,1]
```

### Constraints

- `2 <= nums.length <= 10⁴`
- `-10⁹ <= nums[i] <= 10⁹`
- `-10⁹ <= target <= 10⁹`
- Only one valid answer exists.

### Follow-up

Can you come up with an algorithm that is less than `O(n²)` time complexity?

