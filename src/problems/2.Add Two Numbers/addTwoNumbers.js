/**
 * Definition for singly-linked list.
 * function ListNode(val, next) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function (l1, l2) {
  let dummyNode = new ListNode(0)
  let current = dummyNode
  let carry = 0

  while (l1 !== null || l2 !== null || carry > 0) {
    const num1 = l1 !== null ? l1.val : 0
    const num2 = l2 !== null ? l2.val : 0
    const sum = num1 + num2 + carry
    const grade = new ListNode(sum % 10)
    current.next = grade
    current = current.next
    carry = Math.floor(sum / 10)
    if (l1 !== null) {
      l1 = l1.next
    }

    if (l2 !== null) {
      l2 = l2.next
    }
  }

  return dummyNode.next
}

var addTwoNumbers = function (l1, l2, carry) {
  let headNode = new ListNode(),
    num1 = l1 ? l1.val : 0,
    num2 = l2 ? l2.val : 0,
    result

  carry = carry || 0
  result = num1 + num2 + carry
  if (result >= 10) {
    carry = Math.floor(result / 10)
    result = result % 10
  } else {
    carry = 0
  }
  headNode.val = result
  if ((l1 && l1.next) || (l2 && l2.next) || carry) {
    headNode.next = addTwoNumbers(l1 && l1.next, l2 && l2.next, carry)
  }

  return headNode
}

// var addTwoNumbers = function(l1, l2) {
//     let resultNode = new ListNode(),
//         headNode = resultNode,
//         carry = 0;

//     while (true) {
//         let num1 = l1 ? l1.val : 0,
//             num2 = l2 ? l2.val : 0,
//             result = num1 + num2 + carry;

//         if (result >= 10) {
//             carry = Math.floor(result / 10);
//             result = result % 10;
//         } else {
//             carry = 0;
//         }
//         headNode.val = result;
//         l1 = l1 && l1.next;
//         l2 = l2 && l2.next;
//         if (l1 || l2) {
//             headNode.next = new ListNode();
//             headNode = headNode.next;
//         } else {
//             if (carry) {
//                 headNode.next = new ListNode(carry);
//             }
//             break;
//         }
//     }

//     return resultNode;
// };
